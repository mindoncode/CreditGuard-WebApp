import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';

import Page from '../components/Page';
import { getUserThunk } from '../redux/user/thunk';

function Home({ user, getUser }: Props) {
  useEffect(() => {
    switch (user.status) {
      case 'idle':
        getUser('example id');
        break;
      case 'loading':
        break;
      case 'succeeded':
        break;
      case 'failed':
        // toast.error(user.error);
        break;
      default:
    }
  }, [user]);

  return (
    <Page title='Home'>
      <h2>Home</h2>
      <p>userId: {user.data?.id ?? 'N/A'}</p>
    </Page>
  );
}

const propTypes = {
  user: PropTypes.exact({
    data: PropTypes.any, // TODO: update this to an object
    status: PropTypes.string,
    error: PropTypes.string,
  }).isRequired,
  getUser: PropTypes.func.isRequired,
};
type Props = InferProps<typeof propTypes>;
Home.propTypes = propTypes;

export default connect(
  ({ user }) => ({
    user,
  }),
  {
    getUser: getUserThunk,
  },
)(Home);
