"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { Button } from './ui/button';
import { PlaidLinkOnSuccess, PlaidLinkOptions, usePlaidLink } from 'react-plaid-link';
import { useRouter } from 'next/navigation';
import { createLinkToken, exchangePublicToken } from '@/lib/actions/user.actions';
import Image from 'next/image';

const PlaidLink = ({ user, variant }: PlaidLinkProps) => {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const getLinkToken = async () => {
      try {
        setErrorMessage('');
        const data = await createLinkToken(user);

        if (!data?.linkToken) {
          throw new Error('Unable to initialize Plaid Link. Check Plaid credentials and server logs.');
        }

        setToken(data.linkToken);
      } catch (error) {
        console.error(error);
        setErrorMessage(error instanceof Error ? error.message : 'Unable to initialize Plaid Link.');
      }
    };

    getLinkToken();
  }, [user]);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(async (public_token: string) => {
    const result = await exchangePublicToken({
      publicToken: public_token,
      user,
    });

    if (!result) {
      setErrorMessage('Bank connection failed. Reconnect the bank and check server logs.');
      return;
    }

    router.push('/');
  }, [user, router]);

  const config: PlaidLinkOptions = {
    token,
    onSuccess,
  };

  const { open, ready } = usePlaidLink(config);

  return (
    <div className="flex flex-col gap-3">
      {errorMessage && (
        <p role="alert" className="text-14 font-medium text-red-600">
          {errorMessage}
        </p>
      )}

      {variant === 'primary' ? (
        <Button 
          onClick={() => open()}
          disabled={!ready}
          className="plaidlink-primary"
        >
          Connect bank
        </Button>
      ) : variant === 'ghost' ? (
        <Button onClick={() => open()} variant="ghost" className="plaidlink-ghost">
          <Image 
            src="/icons/connect-bank.svg"
            alt="connect bank"
            width={24}
            height={24}
          />
          <p className="hidden text-[16px] font-semibold text-black-2 xl:block">Connect bank</p>
        </Button>
      ) : (
        <Button onClick={() => open()} className="plaidlink-default">
          <Image 
            src="/icons/connect-bank.svg"
            alt="connect bank"
            width={24}
            height={24}
          />
          <p className="text-[16px] font-semibold text-black-2">Connect bank</p>
        </Button>
      )}
    </div>
  );
};

export default PlaidLink;