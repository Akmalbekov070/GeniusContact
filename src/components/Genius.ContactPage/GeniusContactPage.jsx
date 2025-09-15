import React, { useState } from 'react'
import Link from 'next/link';
import { Box, Button, FormControl, FormLabel, Heading, HStack, Input, VStack } from '@chakra-ui/react';
import { useForm,Controller } from 'react-hook-form';
import { formSchema } from '@/lib/validation';
import PhoneInput from 'react-phone-input-2';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';





export default function GeniusContactPage() {
     const [load, setLoad] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: '',
            phone: '',
            kursnomi: '',
        },
    });

    const onSubmit = async values => {
        setLoad(true);
        const telegramBotId = process.env.NEXT_PUBLIC_TELEGRAM_API;
        const telegramBotKey = process.env.NEXT_PUBLIC_TELEGRAM_KEY_API;

        const promise = fetch(`https://api.telegram.org/bot${telegramBotId}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'no-cache',
            },
            body: JSON.stringify({
                chat_id: telegramBotKey,
                text: `Name: ${values.username},\nPhone: ${values.phone},\ncourse name: ${values.kursnomi}`,
            }),
        })
            .then(() => reset())
            .finally(() => setLoad(false));

        toast.promise(promise, {
            loading: 'Loading...',
            success: 'Successfully sent',
            error: 'Error occurred',
        });
    };
  return (
     <Box w={'full'} h={'670px'}  bg={'black'} pt={32}  px={{ xl: '150px', base: '50px' }} >
            <Heading color={'white'} fontFamily={'serif'}>
                You can leave your request here
            </Heading>

            <form onSubmit={handleSubmit(onSubmit)}>
                <HStack pt={10} spacing={5} display={{ xl: 'flex', lg: 'block' }}>
                    <FormControl isRequired>
                        <FormLabel color={'white'}>Name</FormLabel>
                        <Input {...register('username')} disabled={load} placeholder='Ismingizni kiriting' />
                        {errors.username && <p className='text-red-500'>{errors.username.kursnomi}</p>}
                    </FormControl>

                    {/* <FormControl isRequired py={{ lg: 5, xl: 0 }}>
                        <FormLabel color={'white'}>Phone Number</FormLabel>
                        <PhoneInput />
                        {errors.phone && <p className='text-red-500'>{errors.phone}</p>}
                    </FormControl> */}
                   <FormControl isRequired>
  <FormLabel color="white">Telefon raqami</FormLabel>
  <Input
    type="tel"                               
    placeholder="Telefon raqamingizni kiriting"
    disabled={load}
    {...register('phone', {
      required: 'Telefon raqami majburiy',   
      pattern: {
        value: /^\+?\d{7,15}$/,            
        message: 'Raqam noto‘g‘ri formatda'
      }
    })}
  />
  {errors.phone && (
    <p className="text-red-500">{errors.phone.message}</p> 
  )}
</FormControl>

                    

                    <FormControl>
                        <FormLabel color={'white'}>Course Name</FormLabel>
                        <Input {...register('kursnomi')} color={'white'} placeholder='Kursni Yozing' disabled={load} />
                    </FormControl>

                    <Button disabled={load} color={'white'} bg={'yellow.600'} type='submit' colorScheme='blue' width='full' mt={8}>
                        Send Information
                    </Button>
                </HStack>
            </form>

            <Box w={'full'} display={'flex'} alignItems={'center'} justifyContent={'center'} gap={3} mt={5}>
                <Link href={'https://www.instagram.com/academy_genius_?igsh=MW92aWVjYm52MGF3Yg%3D%3D&utm_source=qr'}>
                </Link>
                <Link href={'https://t.me/geniusacademygroup'}>
                </Link>
            </Box>
        </Box>
  )
}
