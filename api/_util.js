export function json(res, s, d){res.statusCode=s;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(d));}
export function getBearer(req){const h=req.headers['authorization'];if(!h)return null;const [sch,tk]=h.split(' ');return sch&&sch.toLowerCase()==='bearer'?tk:null;}
export function requireAdmin(req){const tk=req.headers['x-admin-token']||getBearer(req)||new URL(req.url,'http://x').searchParams.get('token');if(!process.env.ADMIN_TOKEN||tk!==process.env.ADMIN_TOKEN){const e=new Error('Unauthorized');e.status=401;throw e;}}
