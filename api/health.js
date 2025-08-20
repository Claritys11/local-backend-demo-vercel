import {json} from './_util.js';export default async function h(_req,res){return json(res,200,{ok:true,ts:new Date().toISOString()});}
