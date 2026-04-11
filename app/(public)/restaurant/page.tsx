import PageBanner from '@/components/(public)/PageBanner'


const Restaurant = () => {
    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Restaurant & Menu" name={''} />
        </div>
    )
}

export default Restaurant