// import React from 'react';
// import { 
//   Box, 
//   Typography, 
//   Paper, 
//   Grid, 
//   Divider, 
//   List, 
//   ListItem, 
//   ListItemIcon, 
//   ListItemText, 
//   Chip,
//   Card,
//   CardContent,
//   CardHeader,
//   Avatar
// } from '@mui/material';
// import {
//   CheckCircle,
//   ArrowUpward,
//   Link,
//   Public,
//   EmojiEvents,
//   Timeline,
//   Bolt,
//   FiberManualRecord
// } from '@mui/icons-material';

// const LinkBuildingIllustration = () => {
//   return (
//     <Paper 
//       elevation={3} 
//       sx={{ 
//         position: 'relative', 
//         width: '100%', 
//         height: 'auto', 
//         p: 2, 
//         overflow: 'hidden',
//         borderRadius: 2,
//         backgroundColor: 'white'
//       }}
//     >
//       {/* Header/Toolbar Section */}
//       <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid #e0e0e0' }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//           <FiberManualRecord sx={{ color: '#f44336', fontSize: 12 }} />
//           <FiberManualRecord sx={{ color: '#ffeb3b', fontSize: 12 }} />
//           <FiberManualRecord sx={{ color: '#4caf50', fontSize: 12 }} />
//         </Box>
//         <Typography variant="subtitle2" sx={{ fontWeight: 'medium', color: '#333' }}>SEO Dashboard</Typography>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//           <FiberManualRecord sx={{ color: '#2196f3', fontSize: 16 }} />
//           <Public sx={{ color: '#1565c0', fontSize: 16 }} />
//         </Box>
//       </Box>

//       {/* Main Content */}
//       <Grid container spacing={2} sx={{ mt: 1 }}>
//         {/* Sidebar */}
//         <Grid item xs={3}>
//           <Box sx={{ pr: 2, borderRight: '1px solid #e0e0e0', height: '100%' }}>
//             <Box sx={{ mb: 2 }}>
//               <Typography variant="subtitle2" sx={{ mb: 1, color: '#333' }}>Projects</Typography>
              
//               <ListItem 
//                 sx={{ 
//                   backgroundColor: '#e3f2fd', 
//                   borderRadius: 1, 
//                   mb: 0.5,
//                   py: 0.5
//                 }}
//               >
//                 <ListItemIcon sx={{ minWidth: 30 }}>
//                   <CheckCircle fontSize="small" sx={{ color: '#1976d2' }} />
//                 </ListItemIcon>
//                 <ListItemText 
//                   primary="Website Audit" 
//                   primaryTypographyProps={{ 
//                     variant: 'body2',
//                     sx: { color: '#0d47a1' }
//                   }} 
//                 />
//               </ListItem>
              
//               <ListItem sx={{ py: 0.5 }}>
//                 <ListItemIcon sx={{ minWidth: 30 }}>
//                   <CheckCircle fontSize="small" sx={{ color: '#757575' }} />
//                 </ListItemIcon>
//                 <ListItemText 
//                   primary="Backlink Analysis" 
//                   primaryTypographyProps={{ 
//                     variant: 'body2',
//                     sx: { color: '#616161' }
//                   }} 
//                 />
//               </ListItem>
              
//               <ListItem sx={{ py: 0.5 }}>
//                 <ListItemIcon sx={{ minWidth: 30 }}>
//                   <CheckCircle fontSize="small" sx={{ color: '#757575' }} />
//                 </ListItemIcon>
//                 <ListItemText 
//                   primary="Competitor Research" 
//                   primaryTypographyProps={{ 
//                     variant: 'body2',
//                     sx: { color: '#616161' }
//                   }} 
//                 />
//               </ListItem>
//             </Box>
            
//             {/* <Box>
//               <Typography variant="subtitle2" sx={{ mb: 1, color: '#333' }}>Recent Reports</Typography>
//               <Paper variant="outlined" sx={{ p: 1, mb: 0.5, backgroundColor: '#f5f5f5' }}>
//                 <Typography variant="caption" sx={{ color: '#616161' }}>Weekly Backlinks</Typography>
//               </Paper>
//               <Paper variant="outlined" sx={{ p: 1, backgroundColor: '#f5f5f5' }}>
//                 <Typography variant="caption" sx={{ color: '#616161' }}>Keyword Positions</Typography>
//               </Paper>
//             </Box> */}
//           </Box>
//         </Grid>

//         {/* Main Content */}
//         <Grid item xs={9}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
//             <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', fontSize: '1.1rem' }}>SEO Performance</Typography>
//             <Chip
//               icon={<ArrowUpward sx={{ fontSize: '0.7rem', color: 'white' }} />}
//               label="+32% Growth"
//               size="small"
//               sx={{ 
//                 backgroundColor: '#2e7d32', 
//                 color: 'white',
//                 fontWeight: 'medium',
//                 fontSize: '0.7rem',
//                 borderRadius: '16px',
//                 '.MuiChip-icon': { mr: 0.5 }
//               }}
//             />
//           </Box>

//           {/* Graph Section */}
//           <Card variant="outlined" sx={{ mb: 1.5, border: '1px solid #e0e0e0' }}>
//             <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
//                 <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>Keyword Rankings</Typography>
//                 <Typography variant="caption" sx={{ color: '#1976d2' }}>Last 30 days</Typography>
//               </Box>
//               <Box 
//                 sx={{ 
//                   height: '80px',
//                   borderBottom: '1px solid #e0e0e0',
//                   borderLeft: '1px solid #e0e0e0',
//                   position: 'relative'
//                 }}
//               >
//                 {/* Chart Bar Graphics */}
//                 <Box sx={{ 
//                   position: 'absolute', 
//                   inset: 0, 
//                   display: 'flex', 
//                   alignItems: 'flex-end', 
//                   justifyContent: 'space-around' 
//                 }}>
//                   <Box sx={{ width: 20, height: '25%', backgroundColor: '#bbdefb', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                   <Box sx={{ width: 20, height: '40%', backgroundColor: '#90caf9', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                   <Box sx={{ width: 20, height: '50%', backgroundColor: '#64b5f6', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                   <Box sx={{ width: 20, height: '67%', backgroundColor: '#42a5f5', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                   <Box sx={{ width: 20, height: '75%', backgroundColor: '#2196f3', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                   <Box sx={{ width: 20, height: '80%', backgroundColor: '#1976d2', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                   <Box sx={{ width: 20, height: '85%', backgroundColor: '#0d47a1', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
//                 </Box>
//               </Box>
//               <Box sx={{ 
//                 display: 'flex', 
//                 justifyContent: 'space-between', 
//                 mt: 0.5,
//                 px: 1
//               }}>
//                 {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((month) => (
//                   <Typography key={month} variant="caption" sx={{ color: '#9e9e9e' }}>
//                     {month}
//                   </Typography>
//                 ))}
//               </Box>
//             </CardContent>
//           </Card>
          
//           {/* Backlinks and Metrics */}
//           {/* <Grid container spacing={2}>
//             <Grid item xs={6}>
//               <Card variant="outlined" sx={{ border: '1px solid #e0e0e0' }}>
//                 <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                     <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>Backlink Profile</Typography>
//                     <Link sx={{ fontSize: 18, color: '#1976d2' }} />
//                   </Box>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                     <Avatar sx={{ bgcolor: '#1976d2', width: 40, height: 40 }}>
//                       <Bolt sx={{ fontSize: 20 }} />
//                     </Avatar>
//                     <Box>
//                       <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', lineHeight: 1.2 }}>246</Typography>
//                       <Typography variant="caption" sx={{ color: '#757575' }}>High-Quality Links</Typography>
//                     </Box>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
            
//             <Grid item xs={6}>
//               <Card variant="outlined" sx={{ border: '1px solid #e0e0e0' }}>
//                 <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                     <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>Domain Authority</Typography>
//                     <EmojiEvents sx={{ fontSize: 18, color: '#2e7d32' }} />
//                   </Box>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                     <Avatar sx={{ bgcolor: '#2e7d32', width: 40, height: 40 }}>
//                       <CheckCircle sx={{ fontSize: 20 }} />
//                     </Avatar>
//                     <Box>
//                       <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', lineHeight: 1.2 }}>68/100</Typography>
//                       <Typography variant="caption" sx={{ color: '#757575' }}>Strong Authority Score</Typography>
//                     </Box>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           </Grid> */}
//         </Grid>
//       </Grid>
      
//       {/* Bottom Toolbar */}
//       <Box 
//         sx={{ 
//           position: 'relative', 
//           mt: 2,
//           backgroundColor: '#fafafa', 
//           borderTop: '1px solid #e0e0e0', 
//           p: 1, 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center' 
//         }}
//       >
//         <Box sx={{ display: 'flex', gap: 1 }}>
//           <Avatar sx={{ width: 20, height: 20, bgcolor: '#1976d2' }} />
//           <Avatar sx={{ width: 20, height: 20, bgcolor: '#2e7d32' }} />
//           <Avatar sx={{ width: 20, height: 20, bgcolor: '#ffb300' }} />
//         </Box>
//         <Typography variant="caption" sx={{ fontWeight: 'medium', color: '#757575' }}>
//           Updated: Today, 10:45 AM
//         </Typography>
//       </Box>
//     </Paper>
//   );
// };

// export default LinkBuildingIllustration;






import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Chip,
  Card,
  CardContent,
  Avatar
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { Icon } from '@iconify/react';

// Animations
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.02); }
`;

const slideUp = keyframes`
  0% { transform: translateY(100%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(255, 136, 0, 0.3); }
  50% { box-shadow: 0 0 30px rgba(255, 136, 0, 0.5); }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

// Styled Components
const StyledPaper = styled(Paper)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: 'auto',
  padding: '24px',
  overflow: 'hidden',
  borderRadius: '24px',
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85))',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #F80, #FFB84D, #054ADA, #F80)',
    backgroundSize: '300% auto',
    animation: `${gradientShift} 4s linear infinite`,
  },
}));

const HeaderToolbar = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingBottom: '16px',
  marginBottom: '24px',
  borderBottom: '2px solid rgba(5, 74, 218, 0.1)',
  position: 'relative',
}));

const WindowDots = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
}));

const WindowDot = styled(Box)(({ color }) => ({
  width: '12px',
  height: '12px',
  borderRadius: '50%',
  backgroundColor: color,
  animation: `${pulse} 3s ease-in-out infinite`,
  boxShadow: `0 2px 8px ${color}40`,
}));

const DashboardTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: '1.2rem',
  background: 'linear-gradient(45deg, #054ADA, #F80)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textAlign: 'center',
  letterSpacing: '0.5px',
}));

const StatusIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 16px',
  borderRadius: '20px',
  background: 'linear-gradient(45deg, rgba(5, 74, 218, 0.1), rgba(255, 136, 0, 0.05))',
  border: '1px solid rgba(5, 74, 218, 0.2)',
}));

const SidebarCard = styled(Box)(({ theme }) => ({
  paddingRight: '20px',
  borderRight: '2px solid rgba(5, 74, 218, 0.1)',
  height: '100%',
}));

const ProjectItem = styled(ListItem)(({ active, theme }) => ({
  backgroundColor: active ? 'rgba(5, 74, 218, 0.1)' : 'transparent',
  borderRadius: '12px',
  marginBottom: '8px',
  padding: '12px 16px',
  transition: 'all 0.3s ease',
  border: active ? '1px solid rgba(5, 74, 218, 0.3)' : '1px solid transparent',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: 'rgba(255, 136, 0, 0.05)',
    transform: 'translateX(4px)',
    borderColor: 'rgba(255, 136, 0, 0.3)',
  },
}));

const MetricCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease',
  overflow: 'hidden',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 136, 0, 0.1), transparent)',
    transition: 'left 0.6s ease',
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 16px 48px rgba(5, 74, 218, 0.15)',
    '&::before': {
      left: '100%',
    },
  },
}));

const GrowthChip = styled(Chip)(({ theme }) => ({
  background: 'linear-gradient(45deg, #4caf50, #66bb6a)',
  color: '#fff',
  fontWeight: 700,
  fontSize: '0.8rem',
  borderRadius: '20px',
  boxShadow: '0 4px 16px rgba(76, 175, 80, 0.3)',
  animation: `${glow} 3s ease-in-out infinite`,
  '& .MuiChip-icon': {
    color: '#fff',
    fontSize: '0.9rem',
  },
}));

const ChartContainer = styled(Box)(({ theme }) => ({
  height: '120px',
  borderBottom: '2px solid rgba(5, 74, 218, 0.1)',
  borderLeft: '2px solid rgba(5, 74, 218, 0.1)',
  position: 'relative',
  borderRadius: '8px',
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.5), rgba(5, 74, 218, 0.02))',
}));

const ChartBars = styled(Box)(({ theme }) => ({
  position: 'absolute',
  inset: '8px',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-around',
  gap: '4px',
}));

const ChartBar = styled(Box)(({ height, index, theme }) => ({
  width: '24px',
  height: `${height}%`,
  background: `linear-gradient(180deg, 
    ${index % 2 === 0 ? '#F80' : '#054ADA'}, 
    ${index % 2 === 0 ? '#FFB84D' : '#003FC1'})`,
  borderTopLeftRadius: '6px',
  borderTopRightRadius: '6px',
  animation: `${slideUp} 1s ease-out ${index * 0.1}s both`,
  boxShadow: `0 4px 12px ${index % 2 === 0 ? 'rgba(255, 136, 0, 0.3)' : 'rgba(5, 74, 218, 0.3)'}`,
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
    borderTopLeftRadius: '6px',
    borderTopRightRadius: '6px',
    animation: `${shimmer} 2s ease-in-out infinite`,
    animationDelay: `${index * 0.2}s`,
  },
}));

const BottomToolbar = styled(Box)(({ theme }) => ({
  marginTop: '24px',
  background: 'linear-gradient(135deg, rgba(5, 74, 218, 0.05), rgba(255, 136, 0, 0.03))',
  borderTop: '1px solid rgba(5, 74, 218, 0.1)',
  borderRadius: '12px',
  padding: '16px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const UserAvatars = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '8px',
}));

const UserAvatar = styled(Avatar)(({ color, theme }) => ({
  width: '32px',
  height: '32px',
  background: `linear-gradient(45deg, ${color}, ${color}90)`,
  border: '2px solid rgba(255, 255, 255, 0.8)',
  boxShadow: `0 4px 12px ${color}40`,
  animation: `${pulse} 4s ease-in-out infinite`,
  '&:hover': {
    transform: 'scale(1.1)',
    transition: 'transform 0.2s ease',
  },
}));

const StunningLinkBuildingIllustration = () => {
  const chartData = [30, 45, 55, 70, 80, 85, 90];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

  return (
    <StyledPaper elevation={0} sx={{ maxHeight: '320px' }}>
      {/* Header/Toolbar Section */}
      <HeaderToolbar sx={{ pb: 1, mb: 2 }}>
        <WindowDots>
          <WindowDot color="#f44336" />
          <WindowDot color="#ffeb3b" />
          <WindowDot color="#4caf50" />
        </WindowDots>
        
        <DashboardTitle variant="h6" sx={{ fontSize: '1rem' }}>
          LinkBuilder Dashboard
        </DashboardTitle>
        
        <StatusIndicator sx={{ padding: '4px 12px' }}>
          <Icon icon="mdi:wifi" width="14" height="14" color="#4caf50" />
          <Icon icon="mdi:web" width="16" height="16" color="#054ADA" />
        </StatusIndicator>
      </HeaderToolbar>

      {/* Main Content */}
      <Grid container spacing={2}>
        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <SidebarCard sx={{ pr: 2 }}>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                mb: 1.5, 
                color: '#333',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}
            >
              Active Projects
            </Typography>
            
            <List disablePadding>
              <ProjectItem active sx={{ py: 0.5, mb: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <Icon icon="mdi:check-circle" width="16" height="16" color="#054ADA" />
                </ListItemIcon>
                <ListItemText 
                  primary="Link Building" 
                  primaryTypographyProps={{ 
                    variant: 'body2',
                    sx: { 
                      color: '#054ADA',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                    }
                  }} 
                />
              </ProjectItem>
              
              <ProjectItem sx={{ py: 0.5, mb: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <Icon icon="mdi:chart-line" width="16" height="16" color="#888" />
                </ListItemIcon>
                <ListItemText 
                  primary="SEO Analysis" 
                  primaryTypographyProps={{ 
                    variant: 'body2',
                    sx: { 
                      color: '#666',
                      fontSize: '0.8rem',
                    }
                  }} 
                />
              </ProjectItem>
              
              <ProjectItem sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <Icon icon="mdi:account-search" width="16" height="16" color="#888" />
                </ListItemIcon>
                <ListItemText 
                  primary="Competitor Research" 
                  primaryTypographyProps={{ 
                    variant: 'body2',
                    sx: { 
                      color: '#666',
                      fontSize: '0.8rem',
                    }
                  }} 
                />
              </ProjectItem>
            </List>
          </SidebarCard>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 700, 
                color: '#333', 
                fontSize: '1.1rem',
                fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              }}
            >
              SEO Performance
            </Typography>
            <GrowthChip
              icon={<Icon icon="mdi:trending-up" width="14" height="14" />}
              label="+340% Growth"
              size="small"
              sx={{ height: '24px', fontSize: '0.7rem' }}
            />
          </Box>

          {/* Graph Section */}
          <MetricCard>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontWeight: 600, 
                    color: '#333',
                    fontSize: '0.9rem',
                  }}
                >
                  Organic Traffic Growth
                </Typography>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: '#054ADA',
                    fontWeight: 600,
                    background: 'rgba(5, 74, 218, 0.1)',
                    padding: '2px 8px',
                    borderRadius: '8px',
                    fontSize: '0.7rem',
                  }}
                >
                  Last 7 months
                </Typography>
              </Box>
              
              <ChartContainer sx={{ height: '80px' }}>
                <ChartBars>
                  {chartData.map((height, index) => (
                    <ChartBar key={index} height={height} index={index} sx={{ width: '18px' }} />
                  ))}
                </ChartBars>
              </ChartContainer>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mt: 1,
                px: 0.5
              }}>
                {months.map((month, index) => (
                  <Typography 
                    key={month} 
                    variant="caption" 
                    sx={{ 
                      color: '#888',
                      fontWeight: 500,
                      fontSize: '0.65rem',
                    }}
                  >
                    {month}
                  </Typography>
                ))}
              </Box>
            </CardContent>
          </MetricCard>

          {/* Compact Metrics Row */}
          <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
            <Grid item xs={6}>
              <MetricCard>
                <CardContent sx={{ p: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ 
                      bgcolor: 'linear-gradient(45deg, #054ADA, #003FC1)', 
                      width: 36, 
                      height: 36,
                      boxShadow: '0 4px 12px rgba(5, 74, 218, 0.3)',
                    }}>
                      <Icon icon="mdi:link-variant" width="18" height="18" />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#333', lineHeight: 1.2, fontSize: '1.2rem' }}>
                        246
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#666', fontSize: '0.7rem' }}>
                        Quality Links
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </MetricCard>
            </Grid>
            
            <Grid item xs={6}>
              <MetricCard>
                <CardContent sx={{ p: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ 
                      background: 'linear-gradient(45deg, #F80, #FFB84D)', 
                      width: 36, 
                      height: 36,
                      boxShadow: '0 4px 12px rgba(255, 136, 0, 0.3)',
                    }}>
                      <Icon icon="mdi:trophy" width="18" height="18" />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#333', lineHeight: 1.2, fontSize: '1.2rem' }}>
                        94%
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#666', fontSize: '0.7rem' }}>
                        Success Rate
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </MetricCard>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      
      {/* Compact Bottom Toolbar */}
      <BottomToolbar sx={{ mt: 2, p: 1.5 }}>
        <UserAvatars>
          <UserAvatar color="#054ADA" sx={{ width: '28px', height: '28px' }}>
            <Icon icon="mdi:account" width="14" height="14" />
          </UserAvatar>
          <UserAvatar color="#4caf50" sx={{ width: '28px', height: '28px' }}>
            <Icon icon="mdi:account-check" width="14" height="14" />
          </UserAvatar>
          <UserAvatar color="#F80" sx={{ width: '28px', height: '28px' }}>
            <Icon icon="mdi:account-star" width="14" height="14" />
          </UserAvatar>
        </UserAvatars>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Icon icon="mdi:update" width="14" height="14" color="#666" />
          <Typography 
            variant="caption" 
            sx={{ 
              fontWeight: 600, 
              color: '#666',
              fontSize: '0.7rem',
            }}
          >
            Updated: Today, 10:45 AM
          </Typography>
        </Box>
      </BottomToolbar>
    </StyledPaper>
  );
};

export default StunningLinkBuildingIllustration;