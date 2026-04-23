import '../components/NewInvoiceForm.css';
import { useState } from 'react';

    function NewInvoiceForm({ onClose}) {
        const [dataset, setDataset] = useState({
            address: "",
            city: "",
            post: "",
            country: "",

            fromaddress: "",
            fromemail: "",
            fromname: "",
            fromcity: "",
            frompost: "",
            fromcountry: "",

            invoiceDate: "",
            paymentTerms: "",
            projectdesc: "",
            item1name: "",
            item1qty: "", 
            item1price: "",
            item2name: "",
            item2qty: "",
            item2price: "",
            loading: false,
        });


        const handleChange = (e) => {
            const { name, value } = e.target;
            setDataset((prev) => ({
                ...prev,
                [name]: value
            }));
        };
        const handleSubmit = (e) => {
            e.preventDefault();
            setDataset((prev) => ({ ...prev, loading: true }));
            if( dataset.address === "" || dataset.city === "" || dataset.post === "" || dataset.country === "" || dataset.fromaddress === "" || dataset.fromcity === "" || dataset.frompost === "" || dataset.fromcountry === "" || dataset.invoiceDate === "" || dataset.paymentTerms === "" || dataset.projectdesc === "" || dataset.item1name === "" || dataset.item1qty === "" || dataset.item1price === "" || dataset.item2name === "" || dataset.item2qty === "" || dataset.item2price === ""){
                alert("Please fill in all fields");
                setDataset((prev) => ({ ...prev, loading: false }));
                return;
            }
            const newvalues = {
                id: Date.now().toString(),
                address: dataset.address,
                city: dataset.city,
                post: dataset.post,
                country: dataset.country,

                fromname: dataset.fromname,
                fromaddress: dataset.fromaddress,
                fromcity: dataset.fromcity,
                frompost: dataset.frompost,
                fromcountry: dataset.fromcountry,
                fromemail: dataset.fromemail,

                invoiceDate: dataset.invoiceDate,
                paymentTerms: dataset.paymentTerms,
                projectdesc: dataset.projectdesc, 
                item1name: dataset.item1name,
                item1qty: dataset.item1qty,
                item1price: dataset.item1price,
 
                item2name: dataset.item2name,
                item2qty: dataset.item2qty,
                item2price: dataset.item2price
                
            }
            const exist = JSON.parse(localStorage.getItem("invoices")) || [];
            exist.push(newvalues);
            localStorage.setItem("invoices", JSON.stringify(exist));
            setDataset((prev) => ({ ...prev, loading: false }));
            onClose();
        }


    return (
        <div className="form-overlay">
        <aside className="new-invoice-panel">

            {/* Mobile back button */}
            <form onSubmit={handleSubmit}>
            <button className="panel__back-btn" aria-label="Go back">
            <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 1L2 5L6 9" stroke="#7c5dfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Go back</span>
            </button>

            <h2 className="panel__title">New Invoice</h2>
        
        <div className="panel__scroll">

        
            <fieldset className="form-section">
                <legend className="form-section__legend">Bill From</legend>

                <div className="form-group">
                <label className="form-label" htmlFor="from-street">Street Address</label>
                <input className="form-input" id="from-street" type="text"
                value={dataset.address}
                onChange={handleChange}
                name='address'
                />
                </div>

                <div className="form-row form-row--three">
                <div className="form-group">
                    <label className="form-label" htmlFor="from-city">City</label>
                    <input className="form-input" id="from-city" type="text"
                    name='city'
                    value={dataset.city}
                    onChange={handleChange}

                    />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="from-post">Post Code</label>
                    <input className="form-input" id="from-post" type="number"  
                    onChange={handleChange}
                    name='post'
                    value={dataset.post}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="from-country">Country</label>
                    <input className="form-input" id="from-country" type="text" 
                    onChange={handleChange}
                    value={dataset.country}
                    name='country'
                    />
                </div>
                </div>
            </fieldset>

            {/* ── Bill To ── */}
            <fieldset className="form-section">
                <legend className="form-section__legend">Bill To</legend>

                <div className="form-group">
                <label className="form-label" htmlFor="client-name">Client's Name</label>
                <input className="form-input" id="client-name" type="text"  
                onChange={handleChange}
                value={dataset.fromname}
                name='fromname'
                />
                </div>

                <div className="form-group">
                <label className="form-label" htmlFor="client-email">Client's Email</label>
                <input className="form-input" id="client-email" type="email" 
                onChange={handleChange}
                value={dataset.fromemail}
                name='fromemail'
                />
                </div>

                <div className="form-group">
                <label className="form-label" htmlFor="to-street">Street Address</label>
                <input className="form-input" id="to-street" type="text"  
                onChange={handleChange}
                value={dataset.fromaddress}
                name='fromaddress'
                />
                </div>

                <div className="form-row form-row--three">
                <div className="form-group">
                    <label className="form-label" htmlFor="to-city">City</label>
                    <input className="form-input" id="to-city" type="text"  
                    onChange={handleChange}
                    value={dataset.fromcity}
                    name='fromcity'
                    />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="to-post">Post Code</label>
                    <input className="form-input" id="to-post" type="text"  
                    onChange={handleChange}
                    value={dataset.frompost}
                    name='frompost'
                    />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="to-country">Country</label>
                    <input className="form-input" id="to-country" type="text" 
                    onChange={handleChange}
                    value={dataset.fromcountry}
                    name='fromcountry'
                    />
                </div>
                </div>
            </fieldset>

            {/* ── Invoice Meta ── */}
            <fieldset className="form-section">
                <legend className="form-section__legend form-section__legend--hidden">Invoice Details</legend>

                <div className="form-row form-row--two">
                <div className="form-group">
                    <label className="form-label" htmlFor="invoice-date">Invoice Date</label>
                    <div className="form-input-icon">
                    <input className="form-input" id="invoice-date" type="date" 
                    value={dataset.invoiceDate}
                    onChange={handleChange}
                    name='invoiceDate'
                    />
                    
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="payment-terms">Payment Terms</label>
                    <div className="form-input-icon">
                    <select className="form-input form-select" id="payment-terms" 
                    onChange={handleChange}
                    value={dataset.paymentTerms}
                    name='paymentTerms'
                    >
                        <option value="1">Net 1 Day</option>
                        <option value="7">Net 7 Days</option>
                        <option value="14">Net 14 Days</option>
                        <option value="30">Net 30 Days</option>
                    </select>
                    <svg className="input-icon input-icon--select" width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5.5 5.5L10 1" stroke="#7c5dfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    </div>
                </div>
                </div>

                <div className="form-group">
                <label className="form-label" htmlFor="project-desc">Project Description</label>
                <input className="form-input" id="project-desc" type="text"  
                name='projectdesc'
                onChange={handleChange}
                value={dataset.projectdesc}
                />
                </div>
            </fieldset>

            {/* ── Item List ── */}
            <fieldset className="form-section">
                <legend className="form-section__legend form-section__legend--item-list">Item List</legend>

                <div className="item-list">
                {/* Item row header — desktop/tablet only */}
                <div className="item-list__header" aria-hidden="true">
                    <span>Item Name</span>
                    <span>Qty.</span>
                    <span>Price</span>
                    <span>Total</span>
                    <span></span>
                </div>

                {/* Item 1 */}
                <div className="item-row">
                    <div className="form-group item-row__name">
                    <label className="form-label item-label--mobile">Item Name</label>
                    <input className="form-input" type="text"  
                    onChange={handleChange}
                    value={dataset.item1name}
                    name='item1name'
                    />
                    </div>
                    <div className="form-group item-row__qty">
                    <label className="form-label item-label--mobile">Qty.</label>
                    <input className="form-input" type="number"  
                    onChange={handleChange}
                    value={dataset.item1qty}
                    name='item1qty'
                    />
                    </div>
                    <div className="form-group item-row__price">
                    <label className="form-label item-label--mobile">Price</label>
                    <input className="form-input" type="number" 
                    onChange={handleChange}
                    value={dataset.item1price}
                    name='item1price'
                    />
                    </div>
                    <div className="form-group item-row__total">
                    <label className="form-label item-label--mobile">Total</label>
                    <span className="item-total">{(dataset.item1price) * (dataset.item1qty)}</span>
                    </div>
                    <button className="item-delete-btn" aria-label="Delete item">
                    <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 3.5H12M4.5 3.5V2H8.5V3.5M2 3.5L2.9 14H10.1L11 3.5H2Z" stroke="#888eb0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    </button>
                </div>

                {/* Item 2 */}
                <div className="item-row">
                    <div className="form-group item-row__name">
                    <label className="form-label item-label--mobile">Item Name</label>
                    <input className="form-input" type="text" 
                    onChange={handleChange}
                    value={dataset.item2name}
                    name='item2name'
                    />
                    </div>
                    <div className="form-group item-row__qty">
                    <label className="form-label item-label--mobile">Qty.</label>
                    <input className="form-input" type="number" 
                    onChange={handleChange}
                    value={dataset.item2qty}
                    name='item2qty'/>
                    
                    </div>
                    <div className="form-group item-row__price">
                    <label className="form-label item-label--mobile">Price</label>
                    <input className="form-input" type="number" 
                    onChange={handleChange}
                    value={dataset.item2price}
                    name='item2price'
                    />
                    </div>
                    <div className="form-group item-row__total">
                    <label className="form-label item-label--mobile">Total</label>
                    <span className="item-total">{(dataset.item2price) * (dataset.item2qty)}</span>
                    </div>
                    <button className="item-delete-btn" aria-label="Delete item">
                    <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 3.5H12M4.5 3.5V2H8.5V3.5M2 3.5L2.9 14H10.1L11 3.5H2Z" stroke="#888eb0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    </button>
                </div>
                </div>

                {/* Add New Item */}
                <button className="add-item-btn" type='submit'>+ Add New Item</button>
            </fieldset>

        </div>{/* end scroll */}

            {/* ── Footer Actions ── */}
            <footer className="panel__footer">
            <button className="btn btn--discard" onClick={onClose}>
                Discard
            </button>
            <div className="panel__footer-right">
                <button className="btn btn--draft" type='button'>Save as Draft</button>
                <button className="btn btn--send" type='submit'>Save &amp; Send</button>
            </div>
            </footer>
        
        </form>
        </aside>
        </div>
        
    );
    }

    export default NewInvoiceForm;
