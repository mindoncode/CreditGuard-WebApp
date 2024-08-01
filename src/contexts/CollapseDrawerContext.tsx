import PropTypes, { InferProps } from 'prop-types';
import React, { createContext, useEffect, useMemo, useState } from 'react';

import useResponsive from '../hooks/useResponsive';

const initialState = {
  isCollapse: true,
  collapseClick: false,
  collapseHover: false,
  onToggleCollapse: () => {},
  onHoverEnter: () => {},
  onHoverLeave: () => {},
};

const CollapseDrawerContext = createContext(initialState);

const CollapseDrawerPropTypes = {
  children: PropTypes.node,
};

type CollapseDrawerTypes = InferProps<typeof CollapseDrawerPropTypes>;

function CollapseDrawerProvider({ children }: CollapseDrawerTypes) {
  const isDesktop = useResponsive('up', 'lg');

  const [collapse, setCollapse] = useState({
    click: false,
    hover: false,
  });

  useEffect(() => {
    if (!isDesktop) {
      setCollapse({
        click: false,
        hover: false,
      });
    }
  }, [isDesktop]);

  const handleToggleCollapse = () => {
    setCollapse({ ...collapse, click: !collapse.click });
  };

  const handleHoverEnter = () => {
    if (collapse.click) {
      setCollapse({ ...collapse, hover: true });
    }
  };

  const handleHoverLeave = () => {
    setCollapse({ ...collapse, hover: false });
  };

  return (
    <CollapseDrawerContext.Provider
      value={useMemo(
        () => ({
          isCollapse: collapse.click && !collapse.hover,
          collapseClick: collapse.click,
          collapseHover: collapse.hover,
          onToggleCollapse: handleToggleCollapse,
          onHoverEnter: handleHoverEnter,
          onHoverLeave: handleHoverLeave,
        }),
        [collapse],
      )}
    >
      {children}
    </CollapseDrawerContext.Provider>
  );
}

export { CollapseDrawerContext, CollapseDrawerProvider };
