import { IconType } from "react-icons/lib";
import { MdCabin } from 'react-icons/md'
import { PiVan, PiLighthouse, PiWarehouse } from 'react-icons/pi'
import { TbCaravan, TbTent, TbBuildingCottage } from 'react-icons/tb'
import { GiWoodCabin, GiMushroomHouse } from 'react-icons/gi'


type category = {
    label: categoryLabel;
    icon: IconType;
}

export type categoryLabel =
    | "cabin"
    | 'tent'
    | 'airstream'
    | 'cottage'
    | 'container'
    | 'caravan'
    | 'tiny'
    | 'magic'
    | 'warehouse'
    | 'lodge';


export const categories: category[] = [
    {
        label: 'cabin',
        icon: MdCabin

    },
    {
        label: 'airstream',
        icon: PiVan
    },
    {
        label: 'tent',
        icon: TbTent
    },
    {
        label: 'caravan',
        icon: TbCaravan
    },
    {
        label: 'cottage',
        icon: TbBuildingCottage
    },
    {
        label: 'container',
        icon: GiWoodCabin
    },
    {
        label: 'magic',
        icon: GiMushroomHouse
    },
    {
        label: 'warehouse',
        icon: PiWarehouse
    },
    {
        label: 'tiny',
        icon: PiLighthouse
    },

    {
        label: 'lodge',
        icon: GiWoodCabin
    },

]