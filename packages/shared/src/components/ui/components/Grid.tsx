'use client';

import { Children, type ComponentPropsWithoutRef } from 'react';
import styled from 'styled-components';

const gap = 'clamp(12px, 2vw, 24px)';

export const Grid = styled.div`
  display: grid;
  width: 100%;
  gap: ${gap};
`;

const GridRow = styled.div<{ $columns: number }>`
  display: grid;
  gap: ${gap};
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(${({ $columns }) => Math.min(2, $columns)}, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export function Row({ columns, children, ...props }: ComponentPropsWithoutRef<'div'> & { columns?: number }) {
  return <GridRow data-grid-row="" {...props} $columns={Math.max(1, columns ?? Children.count(children))}>{children}</GridRow>;
}

export const Column = styled.div`
  min-width: 0;
  overflow-wrap: anywhere;
`;
