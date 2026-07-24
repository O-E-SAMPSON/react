import DoneIcon from '@mui/icons-material/Done';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';


function Transparent() {
    return (
        <div className='bg-black pt-30'>
            <div className='text-white text-[40px]'>
                Simple, <span className='text-amber-900'>Transparent</span> Pricing
            </div>
            <div className='text-white text-[20px] pt-10'>
                Choose the plan that fits your business needs. No hidden fees, no surprises.
            </div>
            <div className='text-white text-[15px] pt-10 '>
                <span className='text-amber-900'>Annual</span> (Save 20%) <ToggleOnIcon className='text-amber-400' /> Monthly
            </div>
            <div className='grid grid-cols-3 gap-10  ml-10 mr-6 pt-20 w-310  text-white ' >
                <div className='bg-blue-950 border-2 rounded-md'>
                    <div className='pt-10 text-4xl'>Starter</div>
                    <div className='text-sm'>Perfect for small businesses and freelancers</div>
                    <div className='text-2xl'>$15 <span className=''>/Monthly</span></div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />2 team members</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />20GB cloud storage</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Basic analytics</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Email support</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />1 project</div>
                    <button className='bg-blue-950 border rounded-md h-10 w-90 text-[15px]'>Start with Starter</button>
                </div>

                <div className='bg-amber-800 pt-6 border-2 rounded-md'>
                    <div className='bg-amber-600 h-5 w-20 border rounded-full text-[8px]'>MOST POPULAR</div>
                    <div className=' text-4xl'>Professional</div>
                    <div className='text-sm'>Great for growing businesses and teams</div>
                    <div className='text-2xl'>$39 <span>/Monthly</span></div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />10 team members</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />100GB cloud storage</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Advanced analytics</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Priority email support</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Unlimited projects</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />API access</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Custom integration</div>
                    <button className='bg-blue-950 border rounded-md h-10 w-90 text-[15px]'>Start with Pro</button>
                </div>

                <div className='bg-blue-900 border-2 rounded-md'>
                    <div className='pt-10 text-4xl'>Enterprise</div>
                    <div className='text-sm'>For large organizations with complex needs</div>
                    <div className='text-2xl'>$79 <span>/Monthly</span></div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Unlimited team members</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />500GB cloud storage</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Advanced analytics & reporting</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />24/7 dedicated support</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Unlimited projects</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Full API access</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />Custom integration</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />SSO Authentication</div>
                    <div className='text-2xl'> <DoneIcon className='text-amber-400' />SSO Authentication</div>
                    <button className='bg-blue-950 border rounded-md h-10 w-90 text-[15px]'>Contact Sales</button>
                </div>
            </div>
        </div>
    )
}

export default Transparent