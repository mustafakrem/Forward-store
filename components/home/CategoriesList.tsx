import React from 'react'
import { ScrollArea } from '../ui/scroll-area'
import { categories } from '@/utils/categories';
import Link from 'next/link';

function CategoriesList({ category, search }: { category: string, search: string }) {

    const searchTerm = search ? `&search=${search}` : '';
    return (
        <section>
            <ScrollArea className='py-4'>
                <div className='flex items-center justify-center content-center gap-4'>
                    {
                        categories.map((item) => {
                            return (
                                <Link href={`/?category=${item.label}${searchTerm}`} key={item.label}>
                                    <article className='p-3 felx items-center gap-2 cursor-pointer border rounded-md hover:border-black transition'>
                                        <item.icon />
                                        <p className='capitalize text-sm mt-2'>{item.label}</p>

                                    </article>
                                </Link>
                            )
                        })
                    }

                </div>

            </ScrollArea>
        </section>

    )
}

export default CategoriesList