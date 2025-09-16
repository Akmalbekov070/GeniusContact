import React, { useState } from 'react'
import Link from 'next/link';
import { Box, Button, FormControl, FormLabel, Heading, HStack, Image, Input, VStack } from '@chakra-ui/react';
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
     <Box w={'full'} h={'700px'}  bg={'black'} pt={{xl:32, base:0}}  px={{ xl: '150px', base: '50px' }} >
        <Box  w={'100%'} display={'flex'}
                            alignItems={'center'}
                            justifyContent={'center'}>
        <Image     
							w={24}
							src='https://i.postimg.cc/SxydV0n1/removal-ai-e2c59107-02d4-4e7b-a4bc-dd5d9d16f024-photo-2024-11-04-10-22-39.png'
							alt='Image Genius'
                           
						/>
        </Box>
            <Heading color={'white'} textAlign={'center'} fontSize={{base:'20px'}}  fontFamily={'serif'}>
               📚 Bilim sari ilk qadamni bugun qo‘ying! 
📲 Hoziroq ro‘yxatdan o‘ting☎️
            </Heading>

            <form onSubmit={handleSubmit(onSubmit)}>
                <HStack pt={10} spacing={5} display={{ xl: 'flex', lg: 'block' }} >
                    <FormControl isRequired>
                        <FormLabel color={'yellow.600'}>Name</FormLabel>
                        <Input {...register('username')} color={'blue'} disabled={load} placeholder='Ismingizni kiriting' />
                        {errors.username && <p className='text-red-500'>{errors.username.kursnomi}</p>}
                    </FormControl>

                  
                   <FormControl isRequired py={10}>
  <FormLabel color="yellow.600">Telefon raqami</FormLabel>
  <Input
    type="tel" 
    color={'blue'}                              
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
                        <FormLabel color={'yellow.600'}>Course Name</FormLabel>
                        <Input {...register('kursnomi')} color={'blue'} placeholder='Kursni Yozing' disabled={load} />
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
