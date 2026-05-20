import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import Back from '@/assets/icons/ChevronLeft.svg?react';
import { useReportDetail, useReportEvaluation } from '@/api/report';
import { NavBar } from '@/components/common/NavBar';
import { Description } from '@/components/user/report/Description';
import { ReportImage } from '@/components/user/report/ReportImage';
import { Statistics } from '@/components/user/report/Statistics';
import { Trust } from '@/components/user/report/Trust';
import { Rating } from '@/components/user/report/Rating';
import { useHandleNavigate } from '@/hooks/useHandleNavigate';

export const UserReportDetailPage = () => {
  const { handleGoBack } = useHandleNavigate();

  const { id } = useParams<{ id: string }>();
  const reportId = Number(id);

  const { data: report } = useReportDetail(reportId);
  const { data: evaluation } = useReportEvaluation(reportId);

  const people =
    (evaluation?.helpfulCount ?? 0) + (evaluation?.notHelpfulCount ?? 0);

  return (
    <Container>
      <NavBar left={<Back onClick={handleGoBack} />} />

      <ReportWrapper>
        <Description report={report} />

        <ImageWrapper>
          {report?.fileUrls &&
            report.fileUrls.map((url, index) => (
              <ReportImage key={index} url={url} />
            ))}
        </ImageWrapper>

        <div className="border" />

        <SectionWrapper>
          <div className="title">평가 통계</div>
          <Statistics evaluation={evaluation} />
          <div className="gray">{people}명의 사용자 평가 기반</div>
        </SectionWrapper>

        {report?.fileUrls && report.fileUrls.length > 0 && (
          <div className="border" />
        )}

        {report?.fileUrls && report.fileUrls.length > 0 && (
          <SectionWrapper>
            <Trust trustScore={report?.trustScore} />
          </SectionWrapper>
        )}
      </ReportWrapper>

      <Border />

      <Rating reportId={reportId} evaluation={evaluation} />
    </Container>
  );
};

const Container = styled.div`
  margin-top: 64px;

  .title {
    color: ${({ theme }) => theme.colors.gray1000};
    font-size: ${({ theme }) => theme.font.fontSize.body18};
    font-weight: ${({ theme }) => theme.font.fontWeight.bold};
  }
`;

const ReportWrapper = styled.div`
  padding: 0px 20px 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  .border {
    height: 1px;
    background: ${({ theme }) => theme.colors.gray300};
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: scroll;

  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 1024px) {
    width: 640px;
  }
`;

const SectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  .gray {
    color: ${({ theme }) => theme.colors.gray700};
    font-size: ${({ theme }) => theme.font.fontSize.detail12};
    font-weight: ${({ theme }) => theme.font.fontWeight.medium};
  }
`;

const Border = styled.div`
  height: 12px;
  background: ${({ theme }) => theme.colors.gray300};
`;
