import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import collectionMockup from '../assets/img/NFT Collection.png'; 

export default function OurCollection() {
  return (
    <Box 
      component="section"
      sx={{ 
        backgroundColor: '#0A0516', 
        color: '#ffffff',
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg">
        <Typography 
          variant="subtitle1" 
          align="center" 
          sx={{ 
            color: '#ffffff', 
            fontSize: '16px',
            letterSpacing: '0.03em',
            mb: 2,
            fontWeight: 400
          }}
        >
          Explore Our{' '}
          <Box component="span" sx={{ color: '#B930D4', fontWeight: 600 }}>
            Newly Released NFT Collection
          </Box>
        </Typography>

        <Typography 
          variant="h2" 
          component="h2" 
          align="center" 
          sx={{ 
            fontWeight: 900, 
            fontSize: { xs: '40px', md: '64px' },
            letterSpacing: '0.02em',
            mb: 6,
            textTransform: 'capitalize'
          }}
        >
          Our Collection
        </Typography>

        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            mt: 4,
            width: '100%',
            position: 'relative'
          }}
        >
          <Box 
            component="img" 
            src={collectionMockup} 
            alt="Our NFT Collection Showcase" 
            sx={{ 
              width: '100%',
              maxWidth: '920px',
              height: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0px 15px 35px rgba(0,0,0,0.5))'
            }} 
          />
        </Box>
      </Container>
    </Box>
  );
}