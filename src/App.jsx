import { useState } from 'react'
import './App.css'

function App() {

  const [formData, setFormData] = useState( {
     firstName: "",
     lastName: "", 
     email: "", 
     country: "India",
     streetAddress: "", 
     city: "",
     state: "",
     postalCode: "",
     comments: false,
     candidate: false,
     offers: false,
     pushNotification:"" 
    } )

  function changeHandler (event) {
    const {name, value, checked, type} = event.target;
    setFormData( (perv) => ( {...perv, [name] : type === "checkbox" ? checked : value } ) );
  }

  function submitHandler (event) {
    event.preventDefault();
    console.log("Printing the Form data");
    console.log(formData);
  }

  return (
    <div className='flex flex-col items-center mt-2'>

      <form onSubmit={submitHandler}>

        <label htmlFor='firstName'>First Name</label>

        <br/>

        <input 
          type='text'
          name='firstName'
          id='firstName'
          placeholder='Prashant'
          value={formData.firstName}
          onChange={changeHandler}
          className='outline'
        />

        <br/>

        <label htmlFor='lastName'>Last Name</label>

        <br/>

        <input 
          type='text'
          name='lastName'
          id='lastName'
          placeholder='Saraswat'
          value={formData.lastName}
          onChange={changeHandler}
          className='outline'
        />

        <br/>

        <label htmlFor='email'>Email Address</label>

        <br/>

        <input 
          type='email'
          name='email'
          id='email'
          placeholder='name@abcd.com'
          value={formData.email}
          onChange={changeHandler}
          className='outline'
        />

        <br/>

        <label htmlFor='country'>Country</label>

        <br/>

        <select 
          id='country'
          name='country'
          value={formData.country}
          onChange={changeHandler}
          className='outline'>

          <option value="india">India</option>
          <option value="usa">USA</option>
          <option value="canada">Canada</option>
          <option value="maxico">Maxico</option>

        </select>

        <br/>

        <label htmlFor='streetAddress'>Street Address</label>

        <br/>

        <input 
          type='text'
          name='streetAddress'
          id='streetAddress'
          placeholder='B-25C'
          value={formData.streetAddress}
          onChange={changeHandler}
          className='outline'
        />

        <br/>

        <label htmlFor='city'>City</label>

        <br/>

        <input 
          type='text'
          name='city'
          id='city'
          placeholder='Agra'
          value={formData.city}
          onChange={changeHandler}
          className='outline'
        />

        <br/>

        <label htmlFor='state'>State / Province</label>

        <br/>

        <input 
          type='text'
          name='state'
          id='state'
          placeholder='Uttar Pradesh'
          value={formData.state}
          onChange={changeHandler}
          className='outline'
        />

        <br/>

        <label htmlFor='postalCode'>ZIP / Postal Code</label>

        <br/>

        <input 
          type='number'
          name='postalCode'
          id='postalCode'
          placeholder='282002'
          value={formData.postalCode}
          onChange={changeHandler}
          className='outline'
        />

        <br/>
        <br/>

        <fieldset>

          <legend>By Email</legend>

          <div className='flex'>

            <input 
              id='comments'
              name='comments'
              value={formData.comments}
              type='checkbox'
              onChange={changeHandler}
            />

            <div>

              <label htmlFor='comments'>Comments</label>

              <p>Get notified when someones posts a comment on a posting.</p>

            </div>

          </div>

          <div className='flex'>

            <input 
              id='candidate'
              name='candidate'
              value={formData.candidate}
              type='checkbox'
              onChange={changeHandler}
            />

            <div>

              <label htmlFor='candidate'>Candidate</label>

              <p>Get notified when a candidate applies for a job.</p>

            </div>

          </div>

          <div className='flex'>

            <input 
              id='offers'
              name='offers'
              value={formData.offers}
              type='checkbox'
              onChange={changeHandler}
            />

            <div>

              <label htmlFor='offers'>Offers</label>

              <p>Get notified when a candidate accepts or rejects an offer.</p>

            </div>

          </div>

        </fieldset>

        <br/>
        <br/>

        <fieldset>

          <legend>Push Notification</legend>

          <p>These are d............phone</p>

          <input 
            type='radio'
            id="pushEverything" 
            name="pushNotification" 
            value="Everything" 
            onChange={changeHandler}
          />

          <label htmlFor='pushEverything'>Everything</label>

          <br/>

          <input 
            type="radio" 
            id="pushEmail" 
            name="pushNotification" 
            value="Same as email" 
            onChange={changeHandler} 
          />

          <label htmlFor="pushEmail">Same as Email</label>

          <br/>

          <input
            type="radio" 
            id="pushNothing" 
            name="pushNotification" 
            value="No Push Notification" 
            onChange={changeHandler}
          />

          <label htmlFor="pushNothing">No Push Notification</label>

        </fieldset>

        <button 
          className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
        Save</button>

      </form>

    </div>

  )

}

export default App
