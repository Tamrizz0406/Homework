import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';


import influencerCard from '../assets/img/Picture.png'; 

export default function JoinedInfluencers() {
  return (
    <Box 
      component="section"
      sx={{ 
        backgroundColor: '#0A0516', 
        color: '#ffffff',
        py: { xs: 8, md: 12 },
        position: 'relative'
      }}
    >
      <Container maxWidth="lg">
        
        <Typography 
          variant="subtitle1" 
          sx={{ 
            color: '#ffffff', 
            fontSize: '16px',
            letterSpacing: '0.03em',
            mb: 1,
            fontWeight: 400
          }}
        >
          Watch And Follow Celebrities To Get The Best Collection Of NFTs
        </Typography>

        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: 6,
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Typography 
            variant="h2" 
            component="h2" 
            sx={{ 
              fontWeight: 900, 
              fontSize: { xs: '36px', md: '64px' },
              letterSpacing: '0.02em'
            }}
          >
            Joined Influencers
          </Typography>

          <Button 
            variant="outlined" 
            sx={{ 
              borderColor: '#3b1d5a', 
              color: '#fff', 
              textTransform: 'none',
              px: 4,
              py: 1,
              '&:hover': { borderColor: '#B930D4', backgroundColor: 'rgba(255,255,255,0.02)' }
            }}
          >
            View All
          </Button>
        </Box>

        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: {
              xs: '1fr', 
              sm: '1fr 1fr', 
              md: 'repeat(4, 1fr)'
            }, 
            gap: 3 
          }}
        >
          {[...Array(8)].map((_, index) => (
            <Box 
              key={index}
              sx={{ 
                backgroundColor: '#130B24', 
                borderRadius: '16px', 
                p: 2.5, 
                border: '1px solid rgba(255, 255, 255, 0.03)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box 
                component="img" 
                src={influencerCard} 
                alt="Influencer Showcase" 
                sx={{ 
                  width: '100%', 
                  height: 'auto', 
                  objectFit: 'contain',
                  mb: 2 
                }} 
              />

              <Box 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  mt: 'auto' 
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '16px' }}>
                      John Smith
                    </Typography>
                    <Box component="span" sx={{ color: '#4CAF50', fontSize: '14px' }}>✓</Box>
                  </Box>
                  <Typography sx={{ color: '#8e8a9f', fontSize: '13px' }}>
                    @Jsmith
                  </Typography>
                </Box>

                <Button 
                  variant="outlined" 
                  sx={{ 
                    borderColor: '#3b1d5a', 
                    color: '#fff', 
                    borderRadius: '20px',
                    textTransform: 'none',
                    fontSize: '12px',
                    px: 2.5,
                    py: 0.6,
                    '&:hover': { borderColor: '#B930D4', backgroundColor: 'rgba(185, 48, 212, 0.1)' }
                  }}
                >
                  Follow
                </Button>
              </Box>
            </Box>
          ))}
        </Box>

      </Container>
    </Box>
  );
}