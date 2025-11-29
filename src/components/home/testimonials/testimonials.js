// import React, { useState } from 'react';
// import { styled } from '@mui/material/styles';
// import {
//   Box,
//   Container,
//   Typography,
//   Grid,
//   Card,
//   Avatar,
//   IconButton,
//   Stack,
//   Rating,
// } from '@mui/material';
// import { Icon } from '@iconify/react';

// const TrustWrapper = styled(Box)(({ theme }) => ({
//   position: 'relative',
//   padding: theme.spacing(12, 0),
//   background: 'linear-gradient(180deg, rgba(215, 254, 200, 0.1) 0%, rgba(215, 254, 200, 0) 100%)',
//   overflow: 'hidden',
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     width: '140%',
//     height: '140%',
//     background: `radial-gradient(circle at center, rgba(0, 105, 67, 0.03) 0%, transparent 70%)`,
//     zIndex: 0,
//   },
// }));

// const TestimonialCard = styled(Card)(({ theme, active }) => ({
//   background: active ? '#006943' : '#fff',
//   color: active ? '#D7FEC8' : '#006943',
//   borderRadius: 24,
//   padding: theme.spacing(4),
//   height: '100%',
//   border: `1px solid ${active ? 'rgba(215, 254, 200, 0.2)' : 'rgba(0, 105, 67, 0.1)'}`,
//   transition: 'all 0.3s ease',
//   position: 'relative',
//   overflow: 'visible',
//   cursor: 'pointer',
//   '&:hover': {
//     transform: 'translateY(-8px)',
//     boxShadow: '0 20px 40px rgba(0, 105, 67, 0.1)',
//   },
// }));

// const BrandCard = styled(Card)(({ theme }) => ({
//   background: 'rgba(215, 254, 200, 0.1)',
//   backdropFilter: 'blur(10px)',
//   borderRadius: 16,
//   padding: theme.spacing(3),
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   border: '1px solid rgba(0, 105, 67, 0.1)',
//   transition: 'all 0.3s ease',
//   '&:hover': {
//     background: 'rgba(215, 254, 200, 0.2)',
//     transform: 'translateY(-4px)',
//   },
// }));

// const StatBadge = styled(Box)(({ theme }) => ({
//   background: '#006943',
//   color: '#D7FEC8',
//   borderRadius: 16,
//   padding: theme.spacing(2, 3),
//   display: 'inline-flex',
//   alignItems: 'center',
//   gap: theme.spacing(2),
//   boxShadow: '0 8px 24px rgba(0, 105, 67, 0.15)',
// }));

// const TrustSection = () => {
//   const [activeTestimonial, setActiveTestimonial] = useState(0);

//   const testimonials = [
//     {
//       name: 'Sarah Johnson',
//       position: 'Marketing Director',
//       company: 'TechGrow Solutions',
//       avatar: '/api/placeholder/48/48',
//       rating: 5,
//       text: "The results have been nothing short of extraordinary. Our organic traffic increased by 280% within just 6 months of implementing their link building strategy.",
//       stats: '280% Growth',
//       impact: 'Organic Traffic'
//     },
//     {
//       name: 'Michael Chen',
//       position: 'SEO Manager',
//       company: 'Digital First',
//       avatar: '/api/placeholder/48/48',
//       rating: 5,
//       text: "Their white-hat approach and attention to detail helped us achieve top rankings for our most competitive keywords. Exceptional service and results!",
//       stats: '150+ Keywords',
//       impact: 'Top 3 Rankings'
//     },
//     {
//       name: 'Emma Davis',
//       position: 'CEO',
//       company: 'Innovate Hub',
//       avatar: '/api/placeholder/48/48',
//       rating: 5,
//       text: "The team's expertise in ethical link building has transformed our online presence. We've seen a substantial increase in domain authority and referral traffic.",
//       stats: 'DA 65+',
//       impact: 'Domain Authority'
//     }
//   ];

//   const brandLogos = [
//     { name: 'Brand 1', icon: 'mdi:microsoft' },
//     { name: 'Brand 2', icon: 'mdi:google' },
//     { name: 'Brand 3', icon: 'mdi:amazon' },
//     { name: 'Brand 4', icon: 'mdi:spotify' },
//     { name: 'Brand 5', icon: 'mdi:netflix' },
//   ];

//   return (
//     <TrustWrapper>
//       <Container maxWidth="lg">
//         <Stack spacing={8}>
//           {/* Header Section */}
//           <Stack 
//             direction={{ xs: 'column', md: 'row' }} 
//             justifyContent="space-between" 
//             alignItems={{ xs: 'flex-start', md: 'flex-end' }}
//             spacing={3}
//           >
//             <Box sx={{ maxWidth: 500 }}>
//               <Typography
//                 variant="overline"
//                 sx={{
//                   color: '#006943',
//                   fontWeight: 600,
//                   letterSpacing: '3px',
//                   mb: 2,
//                   display: 'block'
//                 }}
//               >
//                 CLIENT SUCCESS STORIES
//               </Typography>
//               <Typography
//                 variant="h2"
//                 sx={{
//                   fontWeight: 800,
//                   color: '#006943',
//                   fontSize: { xs: '2rem', md: '2.5rem' },
//                   lineHeight: 1.2,
//                 }}
//               >
//                 Trusted by Leading
//                 <br />
//                 Brands Worldwide
//               </Typography>
//             </Box>
//             <StatBadge>
//               <Icon icon="mdi:star" width={24} height={24} />
//               <Box>
//                 <Typography variant="h4" fontWeight="bold">
//                   4.9/5
//                 </Typography>
//                 <Typography variant="body2">
//                   Client Satisfaction
//                 </Typography>
//               </Box>
//             </StatBadge>
//           </Stack>

//           {/* Testimonials Grid */}
//           <Grid container spacing={4}>
//             {testimonials.map((testimonial, index) => (
//               <Grid item xs={12} md={4} key={index}>
//                 <TestimonialCard 
//                   active={activeTestimonial === index}
//                   onClick={() => setActiveTestimonial(index)}
//                 >
//                   <Stack spacing={3}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar 
//                         src={testimonial.avatar}
//                         sx={{ width: 48, height: 48 }}
//                       />
//                       <Box>
//                         <Typography variant="subtitle1" fontWeight="bold">
//                           {testimonial.name}
//                         </Typography>
//                         <Typography variant="body2" sx={{ opacity: 0.8 }}>
//                           {testimonial.position}
//                         </Typography>
//                       </Box>
//                     </Box>

//                     <Rating 
//                       value={testimonial.rating} 
//                       readOnly 
//                       sx={{
//                         color: activeTestimonial === index ? '#D7FEC8' : '#006943'
//                       }}
//                     />

//                     <Typography variant="body1" sx={{ minHeight: 120 }}>
//                       "{testimonial.text}"
//                     </Typography>

//                     <Box sx={{ 
//                       p: 2, 
//                       borderRadius: 2,
//                       background: activeTestimonial === index 
//                         ? 'rgba(215, 254, 200, 0.1)' 
//                         : 'rgba(0, 105, 67, 0.05)',
//                     }}>
//                       <Typography variant="h4" fontWeight="bold" sx={{ mb: 0.5 }}>
//                         {testimonial.stats}
//                       </Typography>
//                       <Typography variant="body2">
//                         {testimonial.impact}
//                       </Typography>
//                     </Box>
//                   </Stack>
//                 </TestimonialCard>
//               </Grid>
//             ))}
//           </Grid>

//           {/* Brands Grid */}
//           <Box>
//             <Typography
//               variant="h6"
//               sx={{
//                 color: '#006943',
//                 textAlign: 'center',
//                 mb: 4,
//                 opacity: 0.8,
//               }}
//             >
//               Trusted by Industry Leaders
//             </Typography>
//             <Grid container spacing={3}>
//               {brandLogos.map((brand, index) => (
//                 <Grid item xs={6} sm={4} md={2.4} key={index}>
//                   <BrandCard>
//                     <Icon 
//                       icon={brand.icon} 
//                       width={40} 
//                       height={40} 
//                       color="#006943"
//                     />
//                   </BrandCard>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>
//         </Stack>
//       </Container>
//     </TrustWrapper>
//   );
// };

// export default TrustSection;














import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  IconButton,
  Stack,
  Rating,
} from '@mui/material';
import { Icon } from '@iconify/react';

const TrustWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  padding: theme.spacing(12, 0),
  background: '#D7FEC8',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '140%',
    height: '140%',
    background: `radial-gradient(circle at center, rgba(0, 105, 67, 0.03) 0%, transparent 70%)`,
    zIndex: 0,
  },
}));

const TestimonialCard = styled(Card)(({ theme, active }) => ({
  background: active ? '#006943' : 'rgba(255, 255, 255, 0.8)',
  color: active ? '#D7FEC8' : '#006943',
  borderRadius: 24,
  padding: theme.spacing(4),
  height: '100%',
  border: `1px solid ${active ? 'rgba(215, 254, 200, 0.2)' : 'rgba(0, 105, 67, 0.1)'}`,
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'visible',
  cursor: 'pointer',
  backdropFilter: 'blur(10px)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0, 105, 67, 0.1)',
  },
}));

const BrandCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  padding: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(0, 105, 67, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: '#fff',
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 30px rgba(0, 105, 67, 0.1)',
  },
}));

const StatBadge = styled(Box)(({ theme }) => ({
  background: '#006943',
  color: '#D7FEC8',
  borderRadius: 16,
  padding: theme.spacing(2, 3),
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  boxShadow: '0 8px 24px rgba(0, 105, 67, 0.15)',
}));

const TrustSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'Marketing Director',
      company: 'TechGrow Solutions',
      avatar: '/api/placeholder/48/48',
      rating: 5,
      text: "The results have been nothing short of extraordinary. Our organic traffic increased by 280% within just 6 months of implementing their link building strategy.",
      stats: '280% Growth',
      impact: 'Organic Traffic'
    },
    {
      name: 'Michael Chen',
      position: 'SEO Manager',
      company: 'Digital First',
      avatar: '/api/placeholder/48/48',
      rating: 5,
      text: "Their white-hat approach and attention to detail helped us achieve top rankings for our most competitive keywords. Exceptional service and results!",
      stats: '150+ Keywords',
      impact: 'Top 3 Rankings'
    },
    {
      name: 'Emma Davis',
      position: 'CEO',
      company: 'Innovate Hub',
      avatar: '/api/placeholder/48/48',
      rating: 5,
      text: "The team's expertise in ethical link building has transformed our online presence. We've seen a substantial increase in domain authority and referral traffic.",
      stats: 'DA 65+',
      impact: 'Domain Authority'
    }
  ];

  const brandLogos = [
    { name: 'Tech Captures', icon: 'mdi:hexagon-outline' },
    { name: 'Rosario Nuestro', icon: 'mdi:alpha-r-box' },
    { name: 'BusinessVirals', icon: 'mdi:trending-up' },
    { name: 'BRAGAV', icon: 'mdi:circle' },
    { name: 'UNIWEB Agency', icon: 'mdi:web' },
    { name: 'promodo', icon: 'mdi:share-variant' },
    { name: 'criticalhits', icon: 'mdi:dots-horizontal' },
    { name: 'Brand 1', icon: 'mdi:microsoft' },
    { name: 'Brand 2', icon: 'mdi:google' },
    { name: 'Brand 3', icon: 'mdi:amazon' },
    { name: 'Brand 4', icon: 'mdi:spotify' },
    { name: 'Brand 5', icon: 'mdi:netflix' },
  ];

  return (
    <TrustWrapper>
      <Container maxWidth="lg">
        <Stack spacing={8}>
          {/* Header Section */}
          <Stack 
            direction={{ xs: 'column', md: 'row' }} 
            justifyContent="space-between" 
            alignItems={{ xs: 'flex-start', md: 'flex-end' }}
            spacing={3}
          >
            <Box sx={{ maxWidth: 500 }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#006943',
                  fontWeight: 600,
                  letterSpacing: '3px',
                  mb: 2,
                  display: 'block'
                }}
              >
                CLIENT SUCCESS STORIES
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
                Trusted by Leading
                <br />
                Brands Worldwide
              </Typography>
            </Box>
            <StatBadge>
              <Icon icon="mdi:star" width={24} height={24} />
              <Box>
                <Typography variant="h4" fontWeight="bold">
                  4.9/5
                </Typography>
                <Typography variant="body2">
                  Client Satisfaction
                </Typography>
              </Box>
            </StatBadge>
          </Stack>

          {/* Testimonials Grid */}
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <TestimonialCard 
                  active={activeTestimonial === index}
                  onClick={() => setActiveTestimonial(index)}
                >
                  <Stack spacing={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar 
                        src={testimonial.avatar}
                        sx={{ width: 48, height: 48 }}
                      />
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {testimonial.name}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                          {testimonial.position}
                        </Typography>
                      </Box>
                    </Box>

                    <Rating 
                      value={testimonial.rating} 
                      readOnly 
                      sx={{
                        color: activeTestimonial === index ? '#D7FEC8' : '#006943'
                      }}
                    />

                    <Typography variant="body1" sx={{ minHeight: 120 }}>
                      "{testimonial.text}"
                    </Typography>

                    <Box sx={{ 
                      p: 2, 
                      borderRadius: 2,
                      background: activeTestimonial === index 
                        ? 'rgba(215, 254, 200, 0.1)' 
                        : 'rgba(0, 105, 67, 0.05)',
                    }}>
                      <Typography variant="h4" fontWeight="bold" sx={{ mb: 0.5 }}>
                        {testimonial.stats}
                      </Typography>
                      <Typography variant="body2">
                        {testimonial.impact}
                      </Typography>
                    </Box>
                  </Stack>
                </TestimonialCard>
              </Grid>
            ))}
          </Grid>

          {/* Brands Grid */}
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: '#006943',
                textAlign: 'center',
                mb: 4,
                opacity: 0.8,
              }}
            >
              Trusted by Industry Leaders
            </Typography>
            <Grid container spacing={3}>
              {brandLogos.map((brand, index) => (
                <Grid item xs={6} sm={4} md={2.4} key={index}>
                  <BrandCard>
                    <Icon 
                      icon={brand.icon} 
                      width={40} 
                      height={40} 
                      color="#006943"
                    />
                  </BrandCard>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Stack>
      </Container>
    </TrustWrapper>
  );
};


export default TrustSection;