import { type Any } from '../../types';

export default function Icon(_theme: Any) {
  return {
    MuiIcon: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  };
}
