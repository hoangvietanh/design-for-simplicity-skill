# Before / After Examples

Short patterns for each principle. Languages are illustrative (TypeScript/React, Python); apply the idea to any stack.

## 1. Cookie vs. Laundry

**Before - signup asks everything up front**
```tsx
<SignupForm fields={["email","password","confirmPassword","fullName",
  "phone","company","jobTitle","country","howDidYouHear"]} />
```
**After - ask only what delivers value now; the rest later, optional**
```tsx
<SignupForm fields={["email","password"]} />
// Profile details collected later, inline, when they are actually needed.
```

**Before - confirmation dialog on every delete**
```tsx
if (confirm("Are you sure you want to delete this item?")) deleteItem(id);
```
**After - act immediately, offer undo**
```tsx
deleteItem(id);
toast("Item deleted", { action: { label: "Undo", onClick: () => restoreItem(id) } });
```

## 2. Climb down the tree

**Before - AI-generated layers for one simple read**
```python
from abc import ABC, abstractmethod

class UserRepositoryInterface(ABC):
    @abstractmethod
    def get(self, user_id): ...

class UserRepository(UserRepositoryInterface):
    def __init__(self, db): self.db = db
    def get(self, user_id): return self.db.get(User, user_id)

class UserService:
    def __init__(self, repo: UserRepositoryInterface): self.repo = repo
    def get_user(self, user_id): return self.repo.get(user_id)

class UserServiceFactory:
    @staticmethod
    def create(db): return UserService(UserRepository(db))
```
**After - one function, same behavior**
```python
def get_user(db, user_id):
    return db.get(User, user_id)
```
Add a layer only when a second real implementation or caller appears.

**Before - new dependency for a one-liner**
```ts
import isEmpty from "lodash/isEmpty";
if (isEmpty(items)) { ... }
```
**After**
```ts
if (items.length === 0) { ... }
```

## 3. Clarity over density

**Before - key action hidden in a nested menu**
```
[...] -> More -> Actions -> Export -> CSV
```
**After - primary action visible, secondary options grouped once**
```
[Export CSV]  [...]  (menu holds rarely used options only)
```

**Before - one component with many modes**
```tsx
<Button primary danger small loading iconOnly outline rounded fullWidth />
```
**After - few, clear variants**
```tsx
<Button variant="primary" size="sm" loading />
<IconButton icon="trash" label="Delete" />
```

## 4. Substance over flash

**Before - pretty, but blank on load and silent on error**
```tsx
const { data } = useQuery(fetchReports);
return <motion.div animate={{ opacity: 1 }}>{data.map(renderCard)}</motion.div>;
```
**After - all states handled first, animation last**
```tsx
const { data, isLoading, error, refetch } = useQuery(fetchReports);
if (isLoading) return <Skeleton rows={3} />;
if (error) return <ErrorState message="We couldn't load your reports." onRetry={refetch} />;
if (data.length === 0) return <EmptyState text="No reports yet." action="Create your first report" />;
return <motion.div animate={{ opacity: 1 }}>{data.map(renderCard)}</motion.div>;
```

## 5. Delightful & human

**Before - machine talk**
```
Error 422: Unprocessable Entity (field: start_date)
```
**After - what happened and what to do**
```
The start date must be before the end date. Please pick an earlier date.
```

**Before - empty state as a dead end**
```
No data.
```
**After - guide to the first action**
```
No projects yet. Create one to start tracking your work.  [New project]
```
