import React from 'react';
import { Box, Container, Typography, Button, Grid, Link } from '@mui/material';

import logo from '../assets/img/logo.png'; 
import socialMediaImg from '../assets/img/Social Icons.png'; 

export default function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        backgroundColor: '#0A0516', 
        color: '#ffffff', 
        pt: { xs: 8, md: 12 }, 
        pb: 4,
        position: 'relative'
      }}
    >
      <Container maxWidth="lg">
        
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center',
            mb: { xs: 10, md: 14 }
          }}
        >
          <Typography 
            variant="h2" 
            sx={{ 
              fontWeight: 900, 
              fontSize: { xs: '36px', md: '64px' }, 
              letterSpacing: '0.02em',
              mb: 5 
            }}
          >
            Ready for Next NFT Drop?
          </Typography>

          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center',
              width: '100%',
              maxWidth: '600px',
              backgroundColor: '#130B24',
              borderRadius: '30px',
              p: 1,
              border: '1px solid rgba(185, 48, 212, 0.2)',
              boxShadow: '0 0 30px rgba(185, 48, 212, 0.05)'
            }}
          >
            <Box 
              component="input"
              type="email"
              placeholder="info@gmail.com"
              sx={{ 
                flexGrow: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: '#ffffff',
                px: 3,
                fontSize: '16px',
                '&::placeholder': {
                  color: 'rgba(255, 255, 255, 0.3)',
                  opacity: 1
                }
              }}
            />
            <Button 
              variant="contained"
              sx={{ 
                minWidth: '60px',
                width: '60px',
                height: '45px',
                borderRadius: '25px',
                backgroundColor: '#B930D4',
                color: '#fff',
                fontSize: '20px',
                fontWeight: 'bold',
                '&:hover': { backgroundColor: '#9327A3' }
              }}
            >
              ➔
            </Button>
          </Box>
        </Box>

        <Grid container spacing={{ xs: 6, md: 4 }} alignItems="flex-center" justifyContent="space-between">
          
          <Grid item xs={12} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: { xs: 'center', md: 'flex-start' } }}>
              <Box component="img" src={logo} alt="HIHAMI" sx={{ height: 40, objectFit: 'contain' }} />
              <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: '0.05em' }}>
                HIHAMI
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box 
              sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                textAlign: 'center',
                px: { md: 2 }
              }}
            >
              <Typography sx={{ color: '#8e8a9f', lineHeight: 1.8, fontSize: '15px', mb: 3, maxWidth: '380px' }}>
                Shihami is the world's leading NFTs marketplace where you can discover, sell and bid NFTs and get rich
              </Typography>

              <Box 
                component="img" 
                src={socialMediaImg} 
                alt="Social Media Links" 
                sx={{ 
                  height: '36px', 
                  width: 'auto', 
                  objectFit: 'contain',
                  cursor: 'pointer'
                }} 
              />
            </Box>
          </Grid>

          <Grid item xs={6} md={2} sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '18px' }}>
                About
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['About NFT', 'Live Auctions', 'NFT Blog', 'Activity'].map((text) => (
                  <Link key={text} href="#" underline="none" sx={{ color: '#8e8a9f', fontSize: '15px', '&:hover': { color: '#B930D4' } }}>
                    {text}
                  </Link>
                ))}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={6} md={2} sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
            <Box sx={{ textAlign: { xs: 'center', md: 'left' }, pr: { md: 2 } }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '18px' }}>
                Support
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['Help & Support', 'Item Details', 'Author Profile', 'Collection'].map((text) => (
                  <Link key={text} href="#" underline="none" sx={{ color: '#8e8a9f', fontSize: '15px', '&:hover': { color: '#B930D4' } }}>
                    {text}
                  </Link>
                ))}
              </Box>
            </Box>
          </Grid>

        </Grid>

        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', mt: 8, pt: 4, display: 'flex', justifyContent: 'center' }}>
          <Typography sx={{ color: '#524e64', fontSize: '14px' }}>
            All rights reserved @Faizansayani
          </Typography>
        </Box>

      </Container>
    </Box>
  );
}