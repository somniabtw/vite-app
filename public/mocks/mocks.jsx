const ContactInfo = [
    {
        id: 1,
        type: 'phone',
        href: '#',
        data: '+901234576',
        icon: 'bi-telephone'
    },
    {
        id: 2,
        type: 'email',
        href: '#',
        data: 'Info@example.com',
        icon: 'bi-envelope'
    }
];

const SocialLinks = [
    {
        id: 1,
        name: 'Facebook',
        url: "https://facebook.com/example",
    },
    {
        id: 2,
        name: 'Twitter',
        url: "https://twitter.com/example",
    },
    {
        id: 3,
        name: 'Instagram',
        url: "https://instagram.com/example",
    },
    {
        id: 4,
        name: 'LinkedIn',
        url: "https://linkedin.com/example",
    }
]

const MOCK_products = [
    {
        image: '/assets/images/product-img-1.jpg',
        name: 'Modern Chair',
        oldPrice: '$59.00',
        price: '$29.00',
    },
    {
        image: '/assets/images/product-img-2.jpg',
        name: 'Floor Lamp',
        oldPrice: '$95.00',
        price: '$89.00',
    },
    {
        image: '/assets/images/product-img-5.jpg',
        name: 'High Back Boss Chair',
        oldPrice: '$78.00',
        price: '$68.00',
    },
    {
        image: '/assets/images/product-img-6.jpg',
        name: 'Fancy Metal Clock',
        oldPrice: '$58.00',
        price: '$38.00',
    },
    {
        image: '/assets/images/product-img-3.jpg',
        name: 'Comfort Chair',
        oldPrice: '$38.00',
        price: '$28.00',
    },
];

const MOCK_slides = [
    {
        image: '/assets/images/slider/slider-img-2.png',
        discount: '20% Sale',
        title: 'Comfy Sofa Home-Office',
        description: 'Comfortable and stylish sofa for your home office.',
        price: '$50',
    },
    {
        image: '/assets/images/slider/slider-img-1.png',
        discount: '10% Sale',
        title: 'Exchange your old furniture',
        description: 'Save up to $50 for your home office.',
        price: '$45',
    },
    {
        image: '/assets/images/slider/slider-img-3.png',
        discount: '25% Sale',
        title: 'Crafted royal comfort sofa',
        description: 'Experience the elegance of timeless craftsmanship.',
        price: '$89',
    },
];

export default { ContactInfo, SocialLinks, MOCK_products, MOCK_slides };