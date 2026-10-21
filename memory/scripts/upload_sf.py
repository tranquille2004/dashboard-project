import asyncio, sys
sys.path.insert(0,'/app/backend')
import server
from datetime import datetime, timezone
p=sys.argv[1]
data=open('/app/frontend/public'+p,'rb').read()
r=server.put_object(f"{server.APP_NAME}{p}",data,'image/jpeg'); print(r)
async def m():
    await server.db.migrated_images.update_one({"original_path":p},{"$set":{"original_path":p,"storage_path":r["path"],"content_type":"image/jpeg","size":len(data),"migrated_at":datetime.now(timezone.utc).isoformat()}},upsert=True)
asyncio.run(m())
