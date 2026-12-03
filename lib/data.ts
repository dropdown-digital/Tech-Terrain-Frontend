export const solutions = [
 {name:'Enterprise ERP',short:'ERP',description:'Connect inventory, procurement, sales and finance. Give every department the same operational picture.',capabilities:['Inventory & procurement','Sales & finance','Operational reporting'],path:'/solutions/erp'},
 {name:'Healthcare Technology',short:'HealthTech',description:'Bring patient administration, appointments and billing into one coordinated workflow.',capabilities:['Patient administration','Appointment coordination','Billing & reporting'],path:'/solutions/healthtech'},
 {name:'Custom Software',short:'Workforce',description:'Software shaped around your processes, your people and the decisions that matter.',capabilities:['Workflow design','Web & mobile applications','Approval systems'],path:'/solutions/custom-software'},
 {name:'Oracle Engineering',short:'Finance',description:'Build data-driven enterprise applications with Oracle APEX, ORDS and PL/SQL.',capabilities:['Oracle APEX','ORDS & PL/SQL','Enterprise applications'],path:'/solutions/custom-software'},
 {name:'System Integrations',short:'Integrations',description:'Connect existing applications through deliberate API design and reliable data exchange.',capabilities:['REST APIs','Data transformation','Workflow orchestration'],path:'/solutions/custom-software'},
 {name:'Analytics & BI',short:'Analytics',description:'Turn fragmented operational records into a shared, actionable view of your business.',capabilities:['Operational dashboards','Data consolidation','Management reporting'],path:'/solutions/custom-software'}
];
export const industries = [
 {name:'Healthcare',label:'CARE, COORDINATED.',challenge:'Patient records, appointment queues and billing should tell the same story.',solution:'Hospital information systems · Workflow management · Healthcare analytics',nodes:['Registration','Appointments','Care workflow','Billing'],path:'/solutions/healthtech'},
 {name:'Manufacturing & RMG',label:'OPERATIONS, ALIGNED.',challenge:'Bring inventory visibility, production coordination and procurement into focus.',solution:'Terrain ERP · Inventory management · Business intelligence',nodes:['Procurement','Materials','Production','Dispatch'],path:'/solutions/erp'},
 {name:'Government',label:'INFORMATION, CONNECTED.',challenge:'Reduce fragmented information across approval workflows and institutional reporting.',solution:'E-governance · Enterprise applications · System integrations',nodes:['Application','Validation','Approval','Reporting'],path:'/solutions/custom-software'},
 {name:'Pharma & FMCG',label:'DISTRIBUTION, VISIBLE.',challenge:'Connect stock coordination, distribution visibility and operational reporting.',solution:'ERP · Custom software · Analytics',nodes:['Supply','Inventory','Distribution','Reporting'],path:'/solutions/erp'},
 {name:'Retail & SMEs',label:'BUSINESS, IN SYNC.',challenge:'Connect sales information, stock management and the tools your team uses every day.',solution:'ERP · Web applications · Integration services',nodes:['Products','Orders','Stock','Accounts'],path:'/solutions/erp'}
];
export const awards=[{year:'2018',title:'Champion',project:'Preventing Duplicate in Development Projects',category:'Digital Government'},{year:'2019',title:'1st Runner Up',project:'Duplication Reduction Management System — DRMS',category:'Digital Government'},{year:'2020',title:'Winner',project:'Rehab HIS',category:'Health and Wellbeing'}];
export type Product={sku:string;name:string;stock:number;unit:string;cost:number;reorder:number};
export const products:Product[]=[{sku:'TR-001',name:'Raw Cotton',stock:2400,unit:'kg',cost:180,reorder:500},{sku:'TR-002',name:'Finished Fabric',stock:1250,unit:'m',cost:320,reorder:250},{sku:'TR-003',name:'Packaging Material',stock:380,unit:'pcs',cost:25,reorder:400}];
export type Order={id:string;sku:string;quantity:number;total:number};
export type ERPState={products:Product[];orders:Order[];log:string[]};
export const initialERP=():ERPState=>({products:products.map(p=>({...p})),orders:[],log:[]});
export function approveOrder(state:ERPState,sku:string,quantity:number,id:string):ERPState {
 const product=state.products.find(p=>p.sku===sku);
 if(state.orders.some(o=>o.id===id)) throw new Error('This order has already been processed.');
 if(!product||!Number.isInteger(quantity)||quantity<=0) throw new Error('Enter a positive whole-number quantity.');
 if(quantity>product.stock) throw new Error('Insufficient stock. Reduce the requested quantity.');
 return {products:state.products.map(p=>p.sku===sku?{...p,stock:p.stock-quantity}:p),orders:[...state.orders,{id,sku,quantity,total:quantity*product.cost}],log:[`Order ${id}: ${quantity} ${product.unit} ${product.name}. Invoice created.`,...state.log]};
}
export const departments=['Physiotherapy','Occupational Therapy','Rehabilitation'];
export type Appointment={id:number;patient:string;department:string;time:string;status:'Scheduled'|'Checked in'|'Completed';invoice:number};
export const appointments=():Appointment[]=>Array.from({length:36},(_,i)=>({id:i+1,patient:`Example patient ${String(i%24+1).padStart(2,'0')}`,department:departments[i%3],time:`${String(9+Math.floor(i/6)).padStart(2,'0')}:${i%2?'30':'00'}`,status:i%6===0?'Completed':i%4===0?'Checked in':'Scheduled',invoice:800+(i%3)*200}));
export function nextAppointment(a:Appointment):Appointment{return {...a,status:a.status==='Scheduled'?'Checked in':'Completed'};}
export const money=(n:number)=>new Intl.NumberFormat('en-BD',{maximumFractionDigits:0}).format(n);
