import React, { useState, useEffect } from 'react';
import { useChannel } from '@storybook/manager-api';
import { styled } from '@storybook/theming';
import { EVENTS, type RedirectEvent } from '../types';

const PanelContainer = styled.div({
  padding: '16px',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
});

const Header = styled.div({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
});

const Title = styled.h3({
  margin: 0,
  fontSize: '16px',
  fontWeight: 600,
});

const ClearButton = styled.button({
  padding: '6px 12px',
  fontSize: '12px',
  backgroundColor: '#FF4785',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: '#E0356D',
  },
});

const EmptyState = styled.div({
  padding: '32px',
  textAlign: 'center',
  color: '#666',
  fontSize: '14px',
});

const RedirectList = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

const RedirectItem = styled.div({
  padding: '12px',
  backgroundColor: '#f6f9fc',
  borderRadius: '4px',
  borderLeft: '3px solid #FF4785',
  fontSize: '13px',
});

const RedirectUrl = styled.div({
  fontWeight: 600,
  marginBottom: '4px',
  wordBreak: 'break-all',
});

const RedirectMeta = styled.div({
  display: 'flex',
  gap: '12px',
  fontSize: '11px',
  color: '#666',
});

const Badge = styled.span({
  padding: '2px 6px',
  backgroundColor: '#E0E0E0',
  borderRadius: '3px',
  fontSize: '10px',
  fontWeight: 500,
});

const MappedBadge = styled(Badge)({
  backgroundColor: '#4CAF50',
  color: 'white',
});

export const Panel: React.FC = () => {
  const [redirects, setRedirects] = useState<RedirectEvent[]>([]);

  const emit = useChannel({
    [EVENTS.REDIRECT_INTERCEPTED]: (event: RedirectEvent) => {
      setRedirects((prev) => [event, ...prev].slice(0, 50)); // Keep last 50
    },
  });

  const handleClear = () => {
    setRedirects([]);
    emit(EVENTS.CLEAR_LOG);
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <PanelContainer>
      <Header>
        <Title>Intercepted Redirects</Title>
        {redirects.length > 0 && (
          <ClearButton onClick={handleClear}>Clear</ClearButton>
        )}
      </Header>

      {redirects.length === 0 ? (
        <EmptyState>
          No redirects intercepted yet.
          <br />
          Interact with your components to see captured navigation attempts.
        </EmptyState>
      ) : (
        <RedirectList>
          {redirects.map((redirect) => (
            <RedirectItem key={redirect.id}>
              <RedirectUrl>{redirect.url}</RedirectUrl>
              <RedirectMeta>
                <Badge>{redirect.method}</Badge>
                {redirect.mappedTo && (
                  <MappedBadge>→ {redirect.mappedTo}</MappedBadge>
                )}
                <span>{formatTime(redirect.timestamp)}</span>
              </RedirectMeta>
            </RedirectItem>
          ))}
        </RedirectList>
      )}
    </PanelContainer>
  );
};
