import {
  Box,
  Button,
  Divider,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import { format, parseISO } from 'date-fns';
import React, { useEffect, useRef, useState } from 'react';
import { connect, useSelector } from 'react-redux';
import { AnyObject } from 'yup/lib/types';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../../components';
import LoadingScreen from '../../../../components/LoadingScreen';
import { toast } from '../../../../components/NotiStackProvider';
import { ENVIRONMENT } from '../../../../config';
import {
  createDisputeLetterThunk,
  getDisputeLettersThunk,
} from '../../../../redux/dispute-letter/thunk';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { bureaus, COLORS, ICONS, IMAGES } from '../../../../utils';
import { endStripeTrialPlan, Plan, PlanState } from '../../../../utils/stripe';

interface IToneLoader {
  tone: string | null;
  isLoading: boolean;
}

function AIDisputeReview({
  user,
  address,
  disputeRoundId,
  selectedDisputeLetter,
  setDisputeLetter,
  disputeLetter,
  setSelectedBureau,
  selectedBureau,
  setLetterPdfKey,
  getDisputeLetters,
  createDisputeLetter,
}: any) {
  const subscription = useSelector((state: any) => state.subscription.data);
  const [plan] = useState<Plan>(subscription.planName);
  const [planState] = useState<PlanState>(subscription.planState);
  const [letterBureaus, setLetterBureaus] = useState<any[]>([]);
  const [letterConfig, setLetterConfig] = useState<any[]>([]);
  const [isLoadingData, setLoadingData] = useState(true);
  const [toneLoader, setToneLoader] = useState<IToneLoader>({
    isLoading: false,
    tone: null,
  });
  const [bureauInfo, setBureauInfo] = useState<AnyObject[]>([]);

  const intervalRef = useRef<NodeJS.Timer | null>();
  const intervalToneRef = useRef<NodeJS.Timer | null>();
  const disputeLetterRef = useRef(disputeLetter);

  const letterTone = [
    'Original',
    'Formal',
    'Casual',
    'Assertive',
    'Empathetic',
    'Skeptical',
  ];

  useEffect(() => {
    if (plan === Plan.FTC_THEFT) {
      setBureauInfo([
        {
          name: 'TransUnion',
          address: [
            'Fraud Victim Assistance Dept.',
            'P.O. Box 2000',
            'Chester, PA 19016',
          ],
        },
        {
          name: 'Experian',
          address: ['Experian', 'P.O. Box 9554', 'Allen, TX 75013'],
        },
        {
          name: 'Equifax',
          address: [
            'Equifax Information Services LLC',
            'Attn: Fraud Department',
            'P.O. Box 740256',
            'Atlanta, GA 30374-0256',
          ],
        },
      ]);
    } else {
      setBureauInfo([
        {
          name: 'TransUnion',
          address: [
            'TransUnion LLC Consumer Dispute Center',
            'P.O. Box 2000',
            'Chester, PA 19016',
          ],
        },
        {
          name: 'Experian',
          address: ['Experian', 'P.O. Box 4500', 'Allen, TX 75013'],
        },
        {
          name: 'Equifax',
          address: [
            'Equifax Information Services LLC',
            'P.O. Box 740256',
            'Atlanta, GA 30348',
          ],
        },
      ]);
    }
  }, [plan]);

  useEffect(() => {
    disputeLetterRef.current = disputeLetter;
  }, [disputeLetter]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      console.log('Processing disputeRoundId', disputeRoundId);

      getDisputeLetters({
        disputeRoundId,
      });
      const currentDisputeLetter = disputeLetterRef.current;

      if (
        currentDisputeLetter.status === 'succeeded' &&
        currentDisputeLetter.data &&
        currentDisputeLetter.data.filter(
          (letter: any) =>
            letter.status !== 'Generated' &&
            letter.letterTone === letterTone[0] &&
            letter.disputeRoundId === +disputeRoundId,
        ).length === 0
      ) {
        const bureauAvailable: string[] =
          currentDisputeLetter.data
            ?.filter((letter: any) => letter.disputeRoundId === disputeRoundId)
            .map((letter: any) => letter.bureau) || [];

        if (bureauAvailable.length) {
          const bureauDataAvailable = bureaus.filter((bureau) =>
            bureauAvailable.includes(bureau.name),
          );
          setLetterBureaus(bureauDataAvailable);
          setLetterConfig(
            bureauDataAvailable.map((bureau) => ({
              bureau: bureau.name,
              letterTone: letterTone[0],
            })),
          );

          clearInterval(intervalRef.current!);
          setLoadingData(false);
        }
      }
    }, 10000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const fetchOrGenerateLetter = async () => {
    if (disputeLetter.data && !isLoadingData) {
      console.log('=== disputeLetter.data', disputeLetter.data);

      const letterData = disputeLetter.data.find(
        (letter: any) =>
          letter.status === 'Generated' &&
          letter.letterTone === letterConfig[selectedBureau]?.letterTone &&
          letter.bureau === letterConfig[selectedBureau]?.bureau,
      );

      if (letterData?.letterSections) {
        setToneLoader({ isLoading: false, tone: null });

        const greetingTokens =
          letterData.letterSections.greetings_and_intro_section
            .split(/\r?\n/)
            .filter((token: string) => token.length);

        const relevantFcraTokens =
          letterData.letterSections.relevant_fcra_statutes_section
            .split(/\r?\n/)
            .filter((token: string) => token.length);

        const accountTokens =
          letterData.letterSections.user_instructions_with_accounts_info_1
            .split(/\r?\n/)
            .map((token: string) => token.replace(/\s+/g, ' ').trim())
            .filter((token: string) => token.length);

        const enclosureTokens =
          letterData.letterSections.enclosures_and_closing_section
            .split(/\r?\n/)
            .filter((token: string) => token.length);

        setDisputeLetter({
          disputeLetterId: letterData.id,
          letterCreateDate: format(
            parseISO(letterData.createdAt),
            'dd/MM/yyyy',
          ),
          subject: letterData.letterSections.dispute_letter_subject,
          greetings: {
            start: greetingTokens.shift(),
            content: greetingTokens,
          },
          relevantFcra: relevantFcraTokens,
          enclosures: {
            start: enclosureTokens.shift(),
            documents: enclosureTokens.filter((token: string) =>
              token.startsWith('('),
            ),
            end: enclosureTokens.filter(
              (token: string) => !token.startsWith('('),
            ),
          },
          disputedAccounts: accountTokens
            .reduce((accounts: string[], _: any, i: number) => {
              const size = 4;
              if (i % size === 0)
                accounts.push(accountTokens.slice(i, i + size));
              return accounts;
            }, [])
            .map(([reason, creditor, account, instructions]: any) => ({
              reason,
              account,
              creditor,
              instructions,
            })),
          userInstructions: letterData.letterSections.user_instructions_1,
        });
      } else {
        setToneLoader({
          isLoading: true,
          tone: letterConfig[selectedBureau].letterTone,
        });

        const disputeLetterCreated = await createDisputeLetter({
          disputeRoundId,
          payload: letterConfig[selectedBureau],
        });

        if (disputeLetterCreated.error) {
          // if (false) {
          toast.error(
            disputeLetterCreated && disputeLetterCreated.payload
              ? disputeLetterCreated.payload.message
              : 'Failed to create dispute letter',
          );
          setToneLoader({
            isLoading: false,
            tone: toneLoader.tone,
          });
        } else {
          console.log('Generated the letter for', {
            disputeRoundId,
            ...letterConfig[selectedBureau],
          });

          intervalToneRef.current = setInterval(() => {
            getDisputeLetters({
              disputeRoundId,
            });
            const currentDisputeLetter = disputeLetterRef.current;

            const selectedToneLetter = currentDisputeLetter.data.find(
              (letter: any) =>
                letter.letterTone ===
                  letterConfig[selectedBureau]?.letterTone &&
                letter.status !== 'Requested',
            );

            if (
              currentDisputeLetter.status === 'succeeded' &&
              currentDisputeLetter.data &&
              selectedToneLetter !== undefined
            ) {
              setToneLoader({
                isLoading: false,
                tone: null,
              });
              clearInterval(intervalToneRef.current!);
              intervalToneRef.current = null;
            }
          }, 10000);
        }
      }
    }
  };

  useEffect(() => {
    fetchOrGenerateLetter();
  }, [disputeLetter.data, selectedBureau, letterConfig]);

  const handleChange = (event: any, newValue: any) => {
    setSelectedBureau(newValue);
  };

  const handLeletterTone = (type: string) => {
    setLetterConfig(
      letterConfig.map((config, index) => ({
        ...config,
        ...(index === selectedBureau ? { letterTone: type } : {}),
      })),
    );

    setLetterPdfKey({
      key: '',
      pdfBlob: '',
    });
  };

  if (isLoadingData || letterBureaus.length === 0) {
    return <LoadingScreen isFullScreen={false} />;
  }

  const handleUpdate = async () => {
    await endStripeTrialPlan(
      `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.home}`,
    );
  };

  return (
    <Box className='flex '>
      <Box className='flex flex-1 w-full'>
        <CardWithContainer
          bg='gray'
          classes='h-full w-full md:!p-8 gap-10 py-8 px-4'
        >
          <Box className='!w-full !mb-1'>
            <Box>
              <Tabs
                value={selectedBureau}
                className='!shadow-[inset_0_-1px_0_#E5E5E5] '
                onChange={handleChange}
                aria-label='basic tabs example'
                TabIndicatorProps={{ style: { background: COLORS.red500 } }}
                sx={{
                  '.Mui-selected': {
                    color: ` !important`,
                    fontWeight: '500 !important',
                  },
                }}
              >
                {letterBureaus.map((bureau) => (
                  <Tab
                    label={bureau.name}
                    className='!pl-0 !py-6 md:!mr-6 !mr-2 !normal-case !text-sm !font-normal !text-gray-800 !min-w-[90px]'
                  />
                ))}
              </Tabs>
            </Box>
          </Box>
          {planState === PlanState.TRIAL && (
            <CardWithContainer
              bg='dark'
              classes=' justify-between   !gap-0 !px-8 md:px-8 !mt-10'
            >
              <Box className='flex items-center justify-center !mb-[100px] relative'>
                <Image
                  source={IMAGES.fcraBg}
                  classes='absolute w-full hidden md:flex -top-6 left-0 z-[-1]'
                />
                <Image
                  source={IMAGES.chartItem}
                  classes='absolute w-full flex md:hidden -top-6 left-0 z-[-1]'
                />
                <Image
                  source={ICONS.lockLogoIcon}
                  classes='w-[58px] h-[58px]'
                />
              </Box>
              <Box className='flex flex-col !mb-8'>
                <Box className='flex flex-col mx-auto xl:mx-[326px] items-center !justify-center !text-center gap-4'>
                  <Text
                    title='Unfortunately the letter for this bureau is not available on your plan'
                    kind='subtitle'
                    classes='!text-white  !tracking-[0.02px]'
                  />
                  <Box className='flex w-[193px] md:w-full justify-center'>
                    <Text
                      title='To access this letter, upgrade your plan'
                      kind='content'
                      classes='!text-[#B8B8B8]'
                    />
                  </Box>
                </Box>
              </Box>
              <Button
                className='rounded-2xl w-full h-[56px] flex max-w items-center justify-center text-sm !py-4 !text-white !bg-red-500 hover:!bg-red-600'
                onClick={() => {
                  handleUpdate();
                }}
              >
                Upgrade Now
              </Button>
            </CardWithContainer>
          )}
          {isLoadingData ? (
            <Box className='flex md:flex-row gap-8 flex-col pt-[30px]'>
              <Box className='flex flex-col w-[211px]'>
                <LoadingScreen isFullScreen={false} />
              </Box>
            </Box>
          ) : (
            <Box>
              <Box className='flex md:flex-row gap-8 flex-col pt-[30px] mb-5'>
                <Box className='flex flex-col w-[211px]'>
                  <Text
                    title={`${user.data?.firstName} ${user.data?.lastName}`}
                    kind='comment'
                    classes='!font-semibold'
                  />
                  <Text
                    title={`${address.data.street}, ${address.data.city}, ${address.data.state}, ${address.data.country}, ${address.data.zipCode}`}
                    kind='comment'
                    classes='!mb-6'
                  />
                  <Box className='flex flex-row'>
                    <Text
                      title='Telephone:'
                      kind='comment'
                      classes='!font-semibold pr-1'
                    />
                    <Text title={user.data.phone} kind='comment' classes='' />
                  </Box>
                  <Box className='flex flex-row'>
                    <Text
                      title='Date of Birth:'
                      kind='comment'
                      classes='!font-semibold pr-1'
                    />
                    <Text
                      title={format(
                        parseISO(user.data?.birthDate),
                        'dd/MM/yyyy',
                      )}
                      kind='comment'
                      classes=''
                    />
                  </Box>
                  <Box className='flex flex-row'>
                    <Text
                      title='SS#:'
                      kind='comment'
                      classes='!font-semibold pr-1'
                    />
                    <Text title={user.data?.ssn} kind='comment' classes='' />
                  </Box>
                </Box>
                <Divider
                  sx={{ color: 'red', height: 163 }}
                  className='hidden md:block'
                  orientation='vertical'
                />
                <Divider
                  sx={{ color: 'red', height: 1 }}
                  className=' md:hidden w-full'
                  orientation='horizontal'
                />
                <Box className='flex flex-col w-[300px] h-[112px]'>
                  {(
                    bureauInfo.find(
                      (bureau: any) =>
                        bureau?.name === letterBureaus[selectedBureau]?.name,
                    )?.address || []
                  ).map((addressLine: string, index: number) => (
                    <Text
                      title={`${addressLine}`}
                      kind='comment'
                      classes={index === 0 ? '!font-semibold !mb-6' : ''}
                    />
                  ))}
                </Box>
              </Box>

              <Divider />
              <Box className='flex flex-col gap-2 my-5'>
                <Text
                  title='Sending date'
                  kind='comment'
                  classes='!font-semibold mt-10'
                />
                <input
                  className='bg-white w-[258px] h-12 outline-none px-4 rounded-xl text-sm text-gray-500'
                  value={`${new Date().getDate()}/${new Date().getMonth()}/${new Date().getFullYear()}`}
                />
              </Box>
              <Box className='flex flex-col'>
                <Text
                  title='Tone adjustment'
                  kind='comment'
                  classes='!font-semibold !mb-2'
                />
                <Text
                  title='Use AI to Further Re-Write Selected Text Below'
                  kind='content'
                  classes=' !mb-4 text-gray'
                />
                <Box className='flex flex-row flex-wrap gap-2 mb-10'>
                  {letterTone.map((item, index) => (
                    <Tooltip
                      key={`${`key${index}`}`}
                      title={
                        <Box className='!py-2 !px-2'>
                          <Text
                            title='Strengthens your stance for clear demands.'
                            classes='!text-xs'
                          />
                        </Box>
                      }
                      arrow
                      placement='top'
                    >
                      <Box key={item}>
                        <CommonButton
                          title={item}
                          kind='gray100'
                          classes={`${letterConfig[selectedBureau]?.letterTone === item ? '!bg-black !text-white hover:!bg-b' : '!bg-gray-100 hover:!bg-black'} hover:!bg-black hover:!text-white !rounded-3xl !px-6 !py-[14px]`}
                          onAction={() => handLeletterTone(item)}
                          loading={
                            toneLoader.tone &&
                            toneLoader.tone === item &&
                            toneLoader.isLoading
                          }
                          disabled={toneLoader.isLoading}
                        />
                      </Box>
                    </Tooltip>
                  ))}
                </Box>
              </Box>
              <Box className='flex flex-col gap-2 mb-4'>
                <Text title='Subject' kind='comment' classes='!font-semibold' />
                <Box className='border border-gray-100 flex flex-wrap gap-2 bg-white p-4 rounded-xl'>
                  <Text
                    title={selectedDisputeLetter?.subject}
                    kind='comment'
                    classes='text-gray-500'
                  />
                </Box>
              </Box>
              <Box className='flex flex-col gap-6'>
                <Text
                  title='Dispute letter'
                  kind='caption'
                  classes='!font-semibold  '
                />
                <Box className=' border border-gray-100 flex flex-col gap-2 bg-white p-4 rounded-xl'>
                  <Text
                    title={selectedDisputeLetter?.greetings.start}
                    kind='comment'
                    classes='text-gray-500'
                  />
                  <Box className='flex flex-wrap gap-1'>
                    {selectedDisputeLetter?.greetings.content.map(
                      (content: string) => (
                        <Typography className='text-gray-500 !text-base break-all'>
                          {content}
                        </Typography>
                      ),
                    )}
                  </Box>
                </Box>

                <Box className=' border border-gray-100 flex flex-col gap-2 bg-white p-4 rounded-xl'>
                  {selectedDisputeLetter?.relevantFcra.map(
                    (frcaSection: string) => (
                      <Box className='flex flex-wrap gap-1'>
                        <Typography className='text-gray-500 !text-base break-all'>
                          {frcaSection}
                        </Typography>
                      </Box>
                    ),
                  )}
                </Box>
                {selectedDisputeLetter?.disputedAccounts.map((dispute: any) => (
                  <Box className='flex flex-col gap-3'>
                    <Box className='ml-4'>
                      <Text
                        title={dispute.reason}
                        kind='comment'
                        classes='!font-semibold text-gray-500'
                      />
                      <Text
                        title={dispute.creditor}
                        kind='comment'
                        classes='!font-semibold text-gray-500'
                      />
                      <Text
                        title={dispute.account}
                        kind='comment'
                        classes='!font-semibold text-gray-500'
                      />
                    </Box>
                  </Box>
                ))}

                <Box className=' border border-gray-100 flex flex-col gap-2 bg-white p-4 rounded-xl'>
                  <Box className='flex flex-wrap gap-1'>
                    <Typography className='text-gray-500 !text-base break-all'>
                      {selectedDisputeLetter?.userInstructions}
                    </Typography>
                  </Box>
                </Box>

                <Box className=' border border-gray-100 flex flex-col gap-2 bg-white p-4 rounded-xl'>
                  <Text
                    title={selectedDisputeLetter?.enclosures.start}
                    kind='comment'
                    classes='!inline !font-semibold text-gray-500'
                  />
                  {selectedDisputeLetter?.enclosures.documents.map(
                    (document: string) => (
                      <Text
                        title={document}
                        kind='comment'
                        classes='text-gray-500'
                      />
                    ),
                  )}
                  <Box className='flex flex-wrap gap-1 mt-4'>
                    {selectedDisputeLetter?.enclosures.end.map(
                      (document: string) => (
                        <Text
                          title={document}
                          kind='comment'
                          classes='text-gray-500'
                        />
                      ),
                    )}
                  </Box>
                </Box>

                <Box className='ml-4'>
                  <Text
                    title='Sincerely,'
                    kind='comment'
                    classes='!font-semibold text-gray-500 !mb-[56px]'
                  />
                  <Divider sx={{ backgroundColor: 'black', width: 149 }} />
                  <Text
                    title={`${user.data?.firstName} ${user.data?.lastName}`}
                    kind='comment'
                    classes='text-green-500 !mt-2'
                  />
                </Box>
              </Box>
            </Box>
          )}
        </CardWithContainer>
      </Box>
    </Box>
  );
}

export default connect(
  ({ user, address, disputeLetter }) => ({ user, address, disputeLetter }),
  {
    getDisputeLetters: getDisputeLettersThunk,
    createDisputeLetter: createDisputeLetterThunk,
  },
)(AIDisputeReview);
