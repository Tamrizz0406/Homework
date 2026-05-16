import React from 'react'
import UserList from './components/UserList'
import WalletSupport from './components/WalletSupport'
import OurCollection from './components/OurCollection'
import LiveAuction from './components/LiveAuction'
import JoinedInfluencers from './components/JoinedInfluencers'  
import Footer from './components/Footer'  


export default function App() {
  return (
    <>
      <UserList />
      <WalletSupport />
      <OurCollection/>
      <LiveAuction />
      <JoinedInfluencers />
      <Footer />
    </>
  )
}
