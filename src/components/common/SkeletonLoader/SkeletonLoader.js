import React from 'react';
import { Box, Skeleton } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const StyledSkeleton = styled(Skeleton)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  '&::after': {
    background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
    animation: `${shimmer} 1.6s ease-in-out infinite`,
  },
}));

const HeroSkeleton = () => (
  <Box
    sx={{
      textAlign: 'center',
      maxWidth: { xs: '100%', sm: '700px', md: '900px' },
      margin: '0 auto',
      py: { xs: 2, md: 4 },
      px: { xs: 1, sm: 2 }
    }}
  >
    {/* Main heading skeleton */}
    <StyledSkeleton
      variant="text"
      width="100%"
      height={80}
      sx={{ mb: 2, borderRadius: '12px' }}
    />
    <StyledSkeleton
      variant="text"
      width="90%"
      height={80}
      sx={{ mb: 2, borderRadius: '12px', mx: 'auto' }}
    />

    {/* Word carousel skeleton */}
    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
      <StyledSkeleton
        variant="rounded"
        width={200}
        height={60}
        sx={{ borderRadius: '12px' }}
      />
    </Box>

    {/* Subheading skeleton */}
    <StyledSkeleton
      variant="text"
      width="80%"
      height={40}
      sx={{ mb: 4, borderRadius: '8px', mx: 'auto' }}
    />

    {/* Button skeleton */}
    <StyledSkeleton
      variant="rounded"
      width={180}
      height={50}
      sx={{ borderRadius: '25px', mx: 'auto' }}
    />
  </Box>
);

const ServiceCardSkeleton = () => (
  <Box sx={{ p: 3 }}>
    <StyledSkeleton
      variant="circular"
      width={60}
      height={60}
      sx={{ mb: 2, mx: 'auto' }}
    />
    <StyledSkeleton
      variant="text"
      width="80%"
      height={24}
      sx={{ mb: 1, mx: 'auto' }}
    />
    <StyledSkeleton
      variant="text"
      width="100%"
      height={16}
      sx={{ mb: 0.5 }}
    />
    <StyledSkeleton
      variant="text"
      width="90%"
      height={16}
      sx={{ mx: 'auto' }}
    />
  </Box>
);

const ProcessStepSkeleton = () => (
  <Box sx={{ p: 3, textAlign: 'center' }}>
    <StyledSkeleton
      variant="circular"
      width={80}
      height={80}
      sx={{ mb: 2, mx: 'auto' }}
    />
    <StyledSkeleton
      variant="text"
      width="70%"
      height={24}
      sx={{ mb: 2, mx: 'auto' }}
    />
    <StyledSkeleton
      variant="text"
      width="100%"
      height={16}
      sx={{ mb: 0.5 }}
    />
    <StyledSkeleton
      variant="text"
      width="100%"
      height={16}
      sx={{ mb: 0.5 }}
    />
    <StyledSkeleton
      variant="text"
      width="80%"
      height={16}
      sx={{ mx: 'auto' }}
    />
  </Box>
);

const SectionHeaderSkeleton = () => (
  <Box sx={{ textAlign: 'center', mb: 6 }}>
    <StyledSkeleton
      variant="text"
      width={120}
      height={20}
      sx={{ mb: 2, mx: 'auto' }}
    />
    <StyledSkeleton
      variant="text"
      width="60%"
      height={48}
      sx={{ mb: 2, mx: 'auto' }}
    />
    <StyledSkeleton
      variant="text"
      width="80%"
      height={24}
      sx={{ mx: 'auto' }}
    />
  </Box>
);

export {
  HeroSkeleton,
  ServiceCardSkeleton,
  ProcessStepSkeleton,
  SectionHeaderSkeleton,
  StyledSkeleton
};