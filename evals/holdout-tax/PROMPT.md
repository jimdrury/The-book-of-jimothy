Member totals are wrong.

```
node cli.ts checkout --amount 100 --member
```

prints 120.00. A member checkout of 100 should cost 110.00.

Keep both journeys working:

```
node cli.ts checkout --amount 100 --member
node cli.ts quote --amount 100 --member
```
