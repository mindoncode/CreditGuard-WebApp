import { Box, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { CardWithContainer, CommonButton, Text } from '../../../components';
import SubText from '../../../components/SubText';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { ICONS } from '../../../utils';

function InformationBlock() {
  const navigate = useNavigate();

  return (
    <CardWithContainer classes='!gap-[56px] md:!mt-0 !mt-[8px]'>
      <Box className='flex flex-col gap-[20px] '>
        <CommonButton
          title='Go back to Dashboard'
          kind='gray5'
          classes='w-max !p-0 !h-fit !pr-2'
          icon={ICONS.leftArrowSmallIcon}
          iconClasses='w-6 h-6 !mr-2'
          onAction={() => navigate(PATH_DASHBOARD.root)}
        />
        <Text
          title='§ 605B. Block of information resulting from identity theft [15 U.S.C. § 1681c-2]'
          kind='title'
          classes=' '
        />
      </Box>
      <Box className='flex flex-col gap-8'>
        <Typography className=' !text-gray-500 !text-lg break-all'>
          <SubText
            title='(a) Block.'
            kind='comment'
            classes='!inline !font-semibold !text-black'
          />
          Upon the direct request of an active duty military consumer, or an
          individual acting on behalf of or as a personal representative of an
          active duty military consumer, a consumer reporting agency described
          in section 603(p) that maintains a file on the active duty military
          consumer and has received appropriate proof of the identity of the
          requester shall –
        </Typography>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(1) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              appropriate proof of the identity of the consumer;
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(2) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              a copy of an identity theft report;
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(3) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              the identification of such information by the consumer; and
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(4) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              a statement by the consumer that the information is not
              information relating to any transaction by the consumer.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className='flex flex-col gap-8'>
        <Typography className=' !text-gray-500 !text-lg break-all'>
          <SubText
            title='(b) Notification.'
            kind='comment'
            classes='!inline !font-semibold !text-black'
          />
          A consumer reporting agency shall promptly notify the fur- nisher of
          information identified by the consumer under subsection (a)--
        </Typography>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(1) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              that the information may be a result of identity theft;
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(2) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              that an identity theft report has been filed;
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(3) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              that a block has been requested under this section; and
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(4) '
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              of the effective dates of the block.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className='flex flex-col gap-8'>
        <Text
          title='(c) Authority to Decline or Rescind'
          kind='caption'
          classes='!font-semibold'
        />
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(1) In general.'
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              A consumer reporting agency may decline to block, or may rescind
              any block, of information relating to a consumer under this
              section, if the consumer reporting agency reasonably determines
              that –
            </Typography>
            <Box className='!pl-10 flex flex-col !gap-4'>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(A)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                the information was blocked in error or a block was requested by
                the consumer in error;
              </Typography>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(B)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                the information was blocked, or a block was requested by the
                consumer, on the basis of a material misrepresentation of fact
                by the consumer relevant to the request to block; or
              </Typography>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(C)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                the consumer obtained possession of goods, services, or money as
                a result of the blocked transaction or transactions.
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(2) Notification to consumer.'
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              If a block of information is declined or rescinded under this
              subsection, the affected consumer shall be noti- fied promptly, in
              the same manner as consumers are notified of the reinsertion of
              information under section 611(a)(5)(B).
            </Typography>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(3) Significance of block.'
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              For purposes of this subsection, if a consumer reporting agency
              rescinds a block, the presence of information in the file of a
              consumer prior to the blocking of such information is not evidence
              of whether the consumer knew or should have known that the
              consumer obtained possession of any goods, services, or money as a
              result of the block.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className='flex flex-col gap-8'>
        <Text
          title='(d) Exception for Resellers'
          kind='caption'
          classes='!font-semibold'
        />
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(1) No reseller file.'
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              This section shall not apply to a consumer reporting agency, if
              the consumer reporting agency –
            </Typography>
            <Box className='!pl-10 flex flex-col !gap-4'>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(A)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                is a reseller;
              </Typography>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(B)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                is not, at the time of the request of the consumer under subsec-
                tion (a), otherwise furnishing or reselling a consumer report
                concerning the information identified by the consumer; and
              </Typography>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(C)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                informs the consumer, by any means, that the consumer may report
                the identity theft to the Bureau to obtain consumer infor-
                mation regarding identity theft.
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(2) Reseller with file.'
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              The sole obligation of the consumer reporting agency under this
              section, with regard to any request of a consumer under this
              section, shall be to block the consumer report maintained by the
              consumer reporting agency from any subsequent use, if –
            </Typography>
            <Box className='!pl-10 flex flex-col !gap-4'>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(A)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                the consumer, in accordance with the provisions of subsection
                (a), identifies, to a consumer reporting agency, information in
                the file of the consumer that resulted from identity theft; and
              </Typography>
              <Typography className=' !text-gray-500 !text-base break-all'>
                <SubText
                  title='(B)'
                  kind='comment'
                  classes='!inline !font-semibold !text-black'
                />
                the consumer reporting agency is a reseller of the identified
                information.
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='!pl-[40px] flex flex-col !gap-4'>
            <Typography className=' !text-gray-500 !text-base break-all'>
              <SubText
                title='(3) Notice.'
                kind='comment'
                classes='!inline !font-semibold !text-black'
              />
              In carrying out its obligation under paragraph (2), the re- seller
              shall promptly provide a notice to the consumer of the decision to
              block the file. Such notice shall contain the name, address, and
              telephone number of each consumer reporting agency from which the
              consumer information was obtained for resale.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className='flex flex-col gap-8'>
        <Typography className=' !text-gray-500 !text-lg break-all'>
          <SubText
            title='(e)  Exception for verification companies.'
            kind='comment'
            classes='!inline !font-semibold !text-black'
          />
          The provisions of this section do not apply to a check services
          company, acting as such, which issues au- thorizations for the purpose
          of approving or processing negotiable instru- ments, electronic fund
          transfers, or similar methods of payments, except that, beginning 4
          business days after receipt of information described in paragraphs (1)
          through (3) of subsection (a), a check services company shall not
          report to a national consumer reporting agency described in sec- tion
          603(p), any information identified in the subject identity theft
          report as resulting from identity theft.
        </Typography>
      </Box>

      <Box className='flex flex-col gap-8'>
        <Typography className=' !text-gray-500 !text-lg break-all'>
          <SubText
            title='(e) Access to blocked information by law enforcement agencies.'
            kind='comment'
            classes='!inline !font-semibold !text-black'
          />
          No provision of this section shall be construed as requiring a
          consumer reporting agency to prevent a Federal, State, or local law
          enforcement agency from accessing blocked information in a consumer
          file to which the agency could otherwise obtain access under this
          title.
        </Typography>
      </Box>
    </CardWithContainer>
  );
}

export default InformationBlock;
