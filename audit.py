"""Deterministic synthetic workforce simulator; no source personnel data."""
import json
SEED=2769
skills=['Wire investigation','Cash reconciliation','Corporate actions','Settlement recovery','KYC exceptions','UAT evidence','Control attestations','Data profiling','KPI reporting','Capacity modelling','SQL review','Process mapping']
teams=['Atlas','Beacon','Compass','Drift','Ember','Forge','Grove','Haven']
def factor(p,s,w):
    home = (p//8)%12
    return max(0,min(100,37+(24 if (s-home)%12<3 else 0)+(p*41+s*29+SEED)%31+((w*(1+p%4)//16)%22)-((w*11+p*7+s*13)%17)))
def run():
    total=checksum=above=0
    for w in range(520):
        for p in range(1000):
            for s in range(12):
                v=factor(p,s,w)
                total+=1; checksum+=v; above+=v>=75
    assert total==6240000 and 0<above<total
    assert len({factor(31,4,w) for w in range(520)})>25
    assert all(factor(1,s,w) in range(101) for s in range(12) for w in range(520))
    data={"skills":skills,"teams":teams,"weeks":{w:[[factor(p,s,w) for s in range(12)] for p in range(1000)] for w in range(508,520)}}
    with open('demo.json','w') as f:json.dump(data,f,separators=(',',':'))
    print(f'{total:,} observations; checksum {checksum:,}; scores ≥75: {above:,}; demo {12*1000*12:,} latest observations')
if __name__=='__main__':run()
