// pages/_app.js (updated)
import { AuthProvider } from '../contexts/AuthContext';
import { NotificationProvider } from '../contexts/NotificationContext';
import { ChatProvider } from '../contexts/ChatContext';
import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <AuthProvider>
        <NotificationProvider>
          <ChatProvider>
            <Component {...pageProps} />
          </ChatProvider>
        </NotificationProvider>
      </AuthProvider>

      <style jsx global>{`
        /* Existing global styles remain unchanged */
      `}</style>
    </>
  );
}