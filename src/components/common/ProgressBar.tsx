import { styled } from 'styled-components';

interface ProgressBarProps {
  percent: number;
}

export const ProgressBar = ({ percent }: ProgressBarProps) => {
  return (
    <ProgressBarWrapper>
      <ProgressBarFill
        percent={percent}
        style={{ width: `${percent}%` }}
      ></ProgressBarFill>
    </ProgressBarWrapper>
  );
};

const ProgressBarWrapper = styled.div`
  width: 100%;
  height: 10px;
  flex-shrink: 0;
  min-width: 100px;
  background: ${({ theme }) => theme.colors.gray300};
  border-radius: 12px !important;
  overflow: hidden !important;
`;

const ProgressBarFill = styled.div<{ percent: number }>`
  height: 100%;
  background-color: ${({ percent, theme }) =>
    percent <= 75 ? theme.colors.red600 : theme.colors.gray1000};
  border-radius: 0px !important;

  transition:
    width 0.3s ease-in-out,
    background-color 0.3s ease-in-out;
`;
