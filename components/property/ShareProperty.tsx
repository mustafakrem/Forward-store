'use client'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Share2 } from 'lucide-react'
import { FacebookIcon, FacebookShareButton, TwitterShareButton, TwitterIcon } from 'react-share'

function ShareProperty() {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant='outline' size='sm' className='gap-1.5 rounded-full'>
                    <Share2 className='w-4 h-4' />
                    Share
                </Button>
            </PopoverTrigger>
            <PopoverContent
                side='bottom'
                align='end'
                sideOffset={8}
                className='flex items-center justify-center gap-4 w-auto px-6 py-4'
            >
                <FacebookShareButton url={typeof window !== 'undefined' ? window.location.href : ''}>
                    <FacebookIcon size={36} round />
                </FacebookShareButton>
                <TwitterShareButton url={typeof window !== 'undefined' ? window.location.href : ''}>
                    <TwitterIcon size={36} round />
                </TwitterShareButton>
            </PopoverContent>
        </Popover>
    )
}

export default ShareProperty