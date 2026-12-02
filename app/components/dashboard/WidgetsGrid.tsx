'use client'

import { useAppSelector } from '@/app/store'
import { SimpleWidget } from './SimpleWidget'

export const WidgetsGrid = () => {

    const count = useAppSelector(count => count.counter.count)

    return (
        <div className="flex flex-wrap p-2">
            <SimpleWidget
                title='Contador'
                subTitle='Descripcion del contador'
                label={`${count}`}
                href='/dashboard/counter'
            />
        </div>
    )
}