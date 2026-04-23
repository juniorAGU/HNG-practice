import React, { use } from 'react'
import EmptyState from './EmptyState'
import { useState, useEffect } from 'react'
import NewInvoiceForm from './NewInvoiceForm';

function InvoicesPage() {
    const [isopen, setIsOpen] = useState(false);
    const [dataset, setDataset] = useState([]);
    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') {
            setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleEsc);

        return () => {
            window.removeEventListener('keydown', handleEsc);
        };
    }, []);
    useEffect(() => {
        const storageData = localStorage.getItem('invoices');
        if (storageData) {
        setDataset(JSON.parse(storageData));
        }
    }, [])
    console.log(dataset)


    const refreshinvoice = () => {
        const storageData = localStorage.getItem('invoices');
        if (storageData) {
        setDataset(JSON.parse(storageData));
        }
    }

    return (
        <section className="invoices-page">
            <header className="invoices-header">
                <div className="invoices-header__left">
                <h1 className="invoices-header__title">Invoices</h1>
                <p className="invoices-header__subtitle">No invoices</p>
                </div>

                <div className="invoices-header__right">
                
                <button className="filter-btn" aria-haspopup="listbox" aria-expanded="false">
                    <span>Filter by status</span>
                    <svg className="filter-btn__chevron" width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5.5 5.5L10 1" stroke="#7c5dfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>

                {/* New Invoice */}
                <button className="new-invoice-btn" onClick={() => setIsOpen(true)}>
                    <span className="new-invoice-btn__icon">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.5 1V10M1 5.5H10" stroke="#7c5dfa" strokeWidth="2.5" strokeLinecap="round"/>
                    </svg>
                    </span>
                    <span>New Invoice</span>
                </button>
                </div>
            </header>

            {
                dataset.length > 0 ? (
                    <div className='invoice-list'>
                        {
                            dataset.map(items => 
                                <div key={items.id} className='items-container'>
                                    <div><p>{items.id}</p></div>
                                    <div><p>{items.invoiceDate}</p></div>
                                    <div><p>{items.fromname}</p></div>
                                    <div><p>${items.item1price} * {items.item1qty}</p></div>
                                    <div className='pending'>
                                        <span>.</span>
                                        <p>pending</p>
                                    </div>
                                    <div><span>
                                        +
                                        </span>
                                    </div>

                                </div>
                            )
                        }
                    </div>
                ) 
                :(
                <div className="invoices-page__body">
                    <EmptyState /> 
                </div>)
            }









            
            {isopen && <div className='newadd' >
                <NewInvoiceForm 
                onClose={() => {
                    setIsOpen(false)
                    refreshinvoice()
                }}
            
                />
                </div>}

        </section>
    )
}

export default InvoicesPage