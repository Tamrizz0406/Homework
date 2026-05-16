import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import metamaskIcon from '../assets/img/Group 12.png';
import binanceIcon from '../assets/img/Group 12 copy.png';
import trustIcon from '../assets/img/Group 12 copy 2.png';
import alphaIcon from '../assets/img/Group 12 copy 3.png';
import coingeckoIcon from '../assets/img/Group 12 copy 4.png';

import step1Icon from '../assets/img/Wallet.png'; 
import step2Icon from '../assets/img/Group 36711.png'; 
import step3Icon from '../assets/img/Group 36712.png'; 
import step4Icon from '../assets/img/Group 36713.png'; 

export default function WalletSupport() {
  return (
    <Box sx={{ backgroundColor: '#0A0516', color: '#ffffff', position: 'relative' }}>
      
      <Box component="section" sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="subtitle1" align="center" sx={{ color: '#ffffff', fontSize: '16px', letterSpacing: '0.03em', mb: 2 }}>
            Trade With World’s{' '}
            <Box component="span" sx={{ color: '#B930D4', fontWeight: 600 }}>
              Most Trusted And Fastest Wallets
            </Box>
          </Typography>

          <Typography variant="h2" component="h2" align="center" sx={{ fontWeight: 900, fontSize: { xs: '36px', md: '64px' }, letterSpacing: '0.02em', mb: 8 }}>
            Wallets We Support
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(5, 1fr)' }, gap: 3 }}>
            <Box sx={{ backgroundColor: '#130B24', borderRadius: '16px', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: '#1C1233', display: 'flex', alignItems: 'center', justifyCenter: 'center', mb: 4, display: 'flex', justifyContent: 'center' }}>
                <Box component="img" src={metamaskIcon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '18px' }}>Metamask</Typography>
            </Box>

            <Box sx={{ backgroundColor: '#130B24', borderRadius: '16px', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: '#1C1233', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
                <Box component="img" src={binanceIcon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '18px' }}>Binance</Typography>
            </Box>

            <Box sx={{ backgroundColor: '#130B24', borderRadius: '16px', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: '#1C1233', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
                <Box component="img" src={trustIcon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '18px' }}>Trust Wallet</Typography>
            </Box>

            <Box sx={{ backgroundColor: '#130B24', borderRadius: '16px', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: '#1C1233', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
                <Box component="img" src={alphaIcon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '18px' }}>Alpha</Typography>
            </Box>

            <Box sx={{ backgroundColor: '#130B24', borderRadius: '16px', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: '#1C1233', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
                <Box component="img" src={coingeckoIcon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '18px' }}>CoinGecko</Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 8, md: 14 } }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h2" align="center" sx={{ fontWeight: 900, fontSize: { xs: '38px', md: '64px' }, letterSpacing: '0.02em', mb: 10 }}>
            How it works
          </Typography>

          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' }, 
              alignItems: 'center', 
              justifyContent: 'space-between',
              gap: { xs: 6, md: 2 } 
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: { xs: '100%', md: '200px' } }}>
              <Box sx={{ width: 100, height:100, borderRadius: '50%', backgroundColor: 'rgba(30, 15, 46, 0.6)', border: '1px solid rgba(185, 48, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, boxShadow: '0 0 25px rgba(185, 48, 212, 0.1)' }}>
                <Box component="img" src={step1Icon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px', whiteSpace: 'nowrap' }}>Set Up Your Wallet</Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', color: 'rgba(255,255,255,0.2)', flexGrow: 1, justifyContent: 'center', mx: 1 }}>
              <Box sx={{ width: '70px', borderTop: '2px dashed rgba(255,255,255,0.25)', mr: 1 }} />
              <Box component="span" sx={{ fontSize: '10px', transform: 'rotate(45deg)', display: 'inline-block', backgroundColor: '#fff', width: '6px', height: '6px' }} />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: { xs: '100%', md: '200px' } }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: 'rgba(30, 15, 46, 0.6)', border: '1px solid rgba(185, 48, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, boxShadow: '0 0 25px rgba(185, 48, 212, 0.1)' }}>
                <Box component="img" src={step2Icon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px', whiteSpace: 'nowrap' }}>Create Your Collection</Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', color: 'rgba(255,255,255,0.2)', flexGrow: 1, justifyContent: 'center', mx: 1 }}>
              <Box sx={{ width: '70px', borderTop: '2px dashed rgba(255,255,255,0.25)', mr: 1 }} />
              <Box component="span" sx={{ fontSize: '10px', transform: 'rotate(45deg)', display: 'inline-block', backgroundColor: '#fff', width: '6px', height: '6px' }} />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: { xs: '100%', md: '200px' } }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: 'rgba(30, 15, 46, 0.6)', border: '1px solid rgba(185, 48, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, boxShadow: '0 0 25px rgba(185, 48, 212, 0.1)' }}>
                <Box component="img" src={step3Icon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px', whiteSpace: 'nowrap' }}>Add Your NFTs</Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', color: 'rgba(255,255,255,0.2)', flexGrow: 1, justifyContent: 'center', mx: 1 }}>
              <Box sx={{ width: '70px', borderTop: '2px dashed rgba(255,255,255,0.25)', mr: 1 }} />
              <Box component="span" sx={{ fontSize: '10px', transform: 'rotate(45deg)', display: 'inline-block', backgroundColor: '#fff', width: '6px', height: '6px' }} />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: { xs: '100%', md: '200px' } }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: 'rgba(30, 15, 46, 0.6)', border: '1px solid rgba(185, 48, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, boxShadow: '0 0 25px rgba(185, 48, 212, 0.1)' }}>
                <Box component="img" src={step4Icon} alt="" sx={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px', whiteSpace: 'nowrap' }}>List Them For Sale</Typography>
            </Box>
          </Box>
        </Container>
      </Box>

    </Box>
  );
}