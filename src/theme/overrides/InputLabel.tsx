import { type Any } from '../../types';

export default function InputLabel(_theme: Any) {
  return {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontWeight: '600',
        },
      },
    },
  };
}
