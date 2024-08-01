import React from 'react';

import createAvatar from '../utils/createAvatar';
import Avatar from './Avatar';

function MyAvatar({ ...other }) {
  const user = {
    photoURL: '',
    displayName: '',
  };

  return (
    <Avatar
      src={user?.photoURL}
      alt={user?.displayName}
      color={user?.photoURL ? 'default' : createAvatar(user?.displayName).color}
      {...other}
    >
      {createAvatar(user?.displayName).name}
    </Avatar>
  );
}

export default MyAvatar;
