import { createSearchParams, useNavigate } from 'react-router-dom';

import { type Any } from '../types';

const useNavigateParams = () => {
  const navigate = useNavigate();

  return (url: string, params: Any) => {
    const path = {
      pathname: url,
      search: createSearchParams(params).toString(),
    };
    navigate(path);
  };
};

export default useNavigateParams;
