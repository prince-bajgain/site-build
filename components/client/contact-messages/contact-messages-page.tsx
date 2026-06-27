"use client"

import { useState } from 'react';
import { ContactMessagesBoard } from '../dashboard/ContactMessagesBoard'
import { useContactMessages } from '@/hooks/client/dashboard/useContactMessages';

const ContactMessages = () => {
    const [search,setSearch] = useState("");
    const { data: contactMessages, isLoading: isLoadingMessages } = useContactMessages({search: search,page_size: 30});
    return (
        <ContactMessagesBoard setSearch={setSearch} search={search} messages={contactMessages} isLoading={isLoadingMessages}/>
    )
}

export default ContactMessages