import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField 
} from '@mui/material';

import user from '../assets/img/User Profile.png';
import NFT from '../assets/img/NFT Pic.png';
import NFT1 from '../assets/img/NFT Pic copy.png';
import NFT2 from '../assets/img/NFT Pic copy 2.png';
import NFT3 from '../assets/img/NFT Pic copy 3.png';



export default function LiveAuction() {
  const [cards, setCards] = useState([
    { id: 1, title: 'Monkey Ape', author: '@JSmith', price: '4.89 ETH', usd: '$ 654,874.86', nftImg: NFT, avatarImg: user },
    { id: 2, title: 'Moonfall', author: '@JSmith', price: '4.89 ETH', usd: '$ 654,874.86', nftImg: NFT1, avatarImg: user },
    { id: 3, title: 'Wired Human', author: '@JSmith', price: '4.89 ETH', usd: '$ 654,874.86', nftImg: NFT2, avatarImg: user },
    { id: 4, title: 'Racer-To-Go', author: '@JSmith', price: '4.89 ETH', usd: '$ 654,874.86', nftImg: NFT3, avatarImg: user },
  ]);

  const [infoOpen, setInfoOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [selectedCard, setSelectedCard] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  const handleDelete = (id) => {
    setCards(cards.filter(card => card.id !== id));
  };

  const openEditModal = (card) => {
    setSelectedCard(card);
    setNewTitle(card.title);
    setEditOpen(true);
  };

  const handleSaveEdit = () => {
    setCards(cards.map(card => 
      card.id === selectedCard.id ? { ...card, title: newTitle } : card
    ));
    setEditOpen(false);
  };

  const handleAddCard = () => {
    if (!newTitle) return;
    const newCard = {
      id: Date.now(),
      title: newTitle,
      author: '@CurrentOwner',
      price: '0.00 ETH',
      usd: '$ 0.00',
      nftImg: NFT,      
      avatarImg: user   
    };
    setCards([...cards, newCard]);
    setNewTitle('');
    setAddOpen(false);
  };

  return (
    <Box component="section" sx={{ backgroundColor: '#0A0516', color: '#ffffff', py: 10 }}>
      <Container maxWidth="lg">
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
          <Typography variant="h3" sx={{ fontWeight: 900, fontSize: { xs: '28px', md: '48px' } }}>
            Live Auction NFTs
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="contained" 
              onClick={() => { setNewTitle(''); setAddOpen(true); }}
              sx={{ backgroundColor: '#9327A3', '&:hover': { backgroundColor: '#aa34bc' }, textTransform: 'none', fontWeight: 600 }}
            >
              Add New NFT
            </Button>
            <Button 
              variant="outlined" 
              onClick={() => setInfoOpen(true)}
              sx={{ borderColor: '#3b1d5a', color: '#fff', '&:hover': { borderColor: '#B930D4' }, textTransform: 'none' }}
            >
              View All
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3 }}>
          {cards.map((card) => (
            <Box 
              key={card.id} 
              sx={{ 
                backgroundColor: '#130B24', 
                borderRadius: '16px', 
                p: 2.5, 
                border: '1px solid rgba(255, 255, 255, 0.03)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box sx={{ width: '100%', borderRadius: '12px', overflow: 'hidden', mb: 2, position: 'relative' }}>
                <Box 
                  component="img" 
                  src={card.nftImg} 
                  alt={card.title} 
                  sx={{ width: '100%', height: '220px', objectFit: 'cover' }} 
                />
                <Box sx={{ position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', px: 1.5, py: 0.5, borderRadius: '20px' }}>
                  <Typography sx={{ fontSize: '12px' }}>❤️ 341</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box 
                  component="img" 
                  src={card.avatarImg} 
                  alt="Avatar" 
                  sx={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                />
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '16px' }}>{card.title}</Typography>
                  <Typography sx={{ color: '#8e8a9f', fontSize: '12px' }}>{card.author}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography sx={{ color: '#8e8a9f', fontSize: '11px' }}>On Sale 🔥</Typography>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>💎 {card.price}</Typography>
                  <Typography sx={{ color: '#8e8a9f', fontSize: '11px' }}>{card.usd}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                <Button 
                  fullWidth 
                  variant="contained" 
                  onClick={() => openEditModal(card)}
                  sx={{ backgroundColor: '#3b1d5a', fontSize: '12px', textTransform: 'none', '&:hover': { backgroundColor: '#5c2f8a' } }}
                >
                  Edit
                </Button>
                <Button 
                  fullWidth 
                  variant="contained" 
                  onClick={() => handleDelete(card.id)}
                  sx={{ backgroundColor: '#a11818', fontSize: '12px', textTransform: 'none', '&:hover': { backgroundColor: '#d32f2f' } }}
                >
                  Delete
                </Button>
              </Box>
            </Box>
          ))}
        </Box>

      </Container>


      <Dialog open={infoOpen} onClose={() => setInfoOpen(false)} PaperProps={{ sx: { bgcolor: '#130B24', color: '#fff', p: 2 } }}>
        <DialogTitle sx={{ fontWeight: 800 }}>Auction Statistics</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: '#8e8a9f' }}>
            Currently viewing all available live items. There are active bids happening in real-time across the Shihami network.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInfoOpen(false)} sx={{ color: '#B930D4' }}>Close</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={addOpen} onClose={() => setAddOpen(false)} PaperProps={{ sx: { bgcolor: '#130B24', color: '#fff', p: 2, minWidth: '300px' } }}>
        <DialogTitle sx={{ fontWeight: 800 }}>Create New NFT Card</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="NFT Title"
            fullWidth
            variant="outlined"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            InputLabelProps={{ style: { color: '#8e8a9f' } }}
            InputProps={{ style: { color: '#fff', backgroundColor: 'rgba(255,255,255,0.03)' } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddOpen(false)} sx={{ color: '#8e8a9f' }}>Cancel</Button>
          <Button onClick={handleAddCard} sx={{ color: '#B930D4', fontWeight: 700 }}>Add</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} PaperProps={{ sx: { bgcolor: '#130B24', color: '#fff', p: 2, minWidth: '300px' } }}>
        <DialogTitle sx={{ fontWeight: 800 }}>Edit NFT Title</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="New Title"
            fullWidth
            variant="outlined"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            InputLabelProps={{ style: { color: '#8e8a9f' } }}
            InputProps={{ style: { color: '#fff', backgroundColor: 'rgba(255,255,255,0.03)' } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)} sx={{ color: '#8e8a9f' }}>Cancel</Button>
          <Button onClick={handleSaveEdit} sx={{ color: '#B930D4', fontWeight: 700 }}>Save</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}