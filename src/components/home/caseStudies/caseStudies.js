import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Button,
  Stack,
  LinearProgress,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ResultsWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  padding: theme.spacing(12, 0),
  background: '#fff',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: `radial-gradient(circle at 0% 0%, rgba(215, 254, 200, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 100% 100%, rgba(0, 105, 67, 0.05) 0%, transparent 50%)`,
  },
}));

const ResultCard = styled(Card)(({ theme }) => ({
  background: '#fff',
  borderRadius: 24,
  padding: theme.spacing(4),
  height: '100%',
  border: '1px solid rgba(0, 105, 67, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0, 105, 67, 0.1)',
  },
}));

const StatsCard = styled(Box)(({ theme }) => ({
  background: 'rgba(215, 254, 200, 0.2)',
  borderRadius: 16,
  padding: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(215, 254, 200, 0.3)',
  },
}));

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          background: '#fff',
          p: 2,
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0, 105, 67, 0.1)',
          border: '1px solid rgba(0, 105, 67, 0.1)',
        }}
      >
        <Typography variant="subtitle2" color="#006943">
          {label}
        </Typography>
        <Typography variant="h6" color="#006943" fontWeight="bold">
          {payload[0].value}%
        </Typography>
      </Box>
    );
  }
  return null;
};

const ResultsSection = () => {
  const [selectedCase, setSelectedCase] = useState(0);

  const cases = [
    {
      title: "E-commerce Growth",
      industry: "Online Retail",
      improvement: "180%",
      duration: "6 months",
      keywords: "2,500+",
      backlinks: "450+",
      chart: [
        { month: 'Jan', growth: 20 },
        { month: 'Feb', growth: 45 },
        { month: 'Mar', growth: 78 },
        { month: 'Apr', growth: 110 },
        { month: 'May', growth: 145 },
        { month: 'Jun', growth: 180 },
      ],
    },
    {
      title: "SaaS Platform",
      industry: "Technology",
      improvement: "245%",
      duration: "8 months",
      keywords: "3,800+",
      backlinks: "680+",
      chart: [
        { month: 'Jan', growth: 30 },
        { month: 'Mar', growth: 85 },
        { month: 'May', growth: 140 },
        { month: 'Jul', growth: 190 },
        { month: 'Aug', growth: 245 },
      ],
    },
  ];

  return (
    <ResultsWrapper>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Header Section */}
          <Grid item xs={12}>
            <Stack spacing={2} sx={{ maxWidth: 600, mb: 6 }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#006943',
                  fontWeight: 600,
                  letterSpacing: '3px',
                }}
              >
                SUCCESS STORIES
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  color: '#006943',
                  fontSize: { xs: '2rem', md: '2.5rem' },
                  lineHeight: 1.2,
                }}
              >
                Real Results,
                <br />
                Measurable Impact
              </Typography>
            </Stack>
          </Grid>

          {/* Case Study Cards */}
          <Grid item xs={12} md={4}>
            <Stack spacing={3}>
              {cases.map((caseStudy, index) => (
                <ResultCard
                  key={index}
                  onClick={() => setSelectedCase(index)}
                  sx={{
                    cursor: 'pointer',
                    border: selectedCase === index ? '2px solid #006943' : undefined,
                  }}
                >
                  <Stack spacing={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Icon
                        icon={index === 0 ? 'mdi:shopping' : 'mdi:laptop'}
                        width={32}
                        height={32}
                        color="#006943"
                      />
                      <Typography variant="h6" fontWeight="bold" color="#006943">
                        {caseStudy.title}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Traffic Growth
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={parseInt(caseStudy.improvement)}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: 'rgba(0, 105, 67, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: '#006943',
                          },
                        }}
                      />
                      <Typography
                        variant="h4"
                        sx={{ color: '#006943', fontWeight: 'bold', mt: 1 }}
                      >
                        {caseStudy.improvement}%
                      </Typography>
                    </Box>
                  </Stack>
                </ResultCard>
              ))}
            </Stack>
          </Grid>

          {/* Results Dashboard */}
          <Grid item xs={12} md={8}>
            <ResultCard sx={{ height: '100%' }}>
              <Stack spacing={4}>
                <Box>
                  <Typography variant="h5" color="#006943" fontWeight="bold" sx={{ mb: 1 }}>
                    Growth Analytics
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {cases[selectedCase].industry} • {cases[selectedCase].duration} timeline
                  </Typography>
                </Box>

                {/* Chart */}
                <Box sx={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <LineChart data={cases[selectedCase].chart}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 105, 67, 0.1)" />
                      <XAxis
                        dataKey="month"
                        stroke="#006943"
                        tick={{ fill: '#006943' }}
                      />
                      <YAxis
                        stroke="#006943"
                        tick={{ fill: '#006943' }}
                        label={{ 
                          value: 'Growth %',
                          angle: -90,
                          position: 'insideLeft',
                          fill: '#006943'
                        }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="growth"
                        stroke="#006943"
                        strokeWidth={3}
                        dot={{ fill: '#D7FEC8', stroke: '#006943', strokeWidth: 2, r: 6 }}
                        activeDot={{ r: 8, fill: '#006943' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>

                {/* Stats Grid */}
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <StatsCard>
                      <Icon icon="mdi:keyword" width={32} height={32} color="#006943" />
                      <Box>
                        <Typography variant="h4" color="#006943" fontWeight="bold">
                          {cases[selectedCase].keywords}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Keywords Ranked
                        </Typography>
                      </Box>
                    </StatsCard>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <StatsCard>
                      <Icon icon="mdi:link-variant" width={32} height={32} color="#006943" />
                      <Box>
                        <Typography variant="h4" color="#006943" fontWeight="bold">
                          {cases[selectedCase].backlinks}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Quality Backlinks
                        </Typography>
                      </Box>
                    </StatsCard>
                  </Grid>
                </Grid>

                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    background: '#006943',
                    color: '#fff',
                    borderRadius: '30px',
                    '&:hover': {
                      background: '#005536',
                    },
                  }}
                >
                  View Full Case Study
                </Button>
              </Stack>
            </ResultCard>
          </Grid>
        </Grid>
      </Container>
    </ResultsWrapper>
  );
};

export default ResultsSection;