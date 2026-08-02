export type SandboxExample = {
  id: string;
  title: string;
  code: string;
};

export const SANDBOX_EXAMPLES: SandboxExample[] = [
  {
    id: 'array-pipeline',
    title: 'Array pipelines',
    code: `import Array from 'std:array'

users = [
  { username: 'alice', active: false },
  { username: 'bob', active: true },
  { username: 'charlie', active: false },
  { username: 'diana', active: true },
]

activeUsers = users
  |> Array.filter((user: { username: String, active: Boolean }): Boolean => user.active)
  |> Array.map((user: { username: String, active: Boolean }): String => user.username)`,
  },
  {
    id: 'typed-functions',
    title: 'Typed functions',
    code: `greet = (name: String, excited: Boolean): String => {
  message = 'Hello, ' + name
  if (excited) { message + '!' } else { message + '.' }
}

greeting = greet('Ada', true)`,
  },
  {
    id: 'pattern-matching',
    title: 'Pattern matching',
    code: `type User =
  | { tag: 'guest' }
  | { tag: 'member', name: String }

displayName = (user: User): String => match (user) {
  { tag: 'guest' } => 'Guest',
  { tag: 'member', name } => name,
}

currentUser = { tag: 'member', name: 'Grace' }
label = displayName(currentUser)`,
  },
  {
    id: 'generators',
    title: 'Generators and yield',
    code: `counter = *(start: Number, end: Number): Sequence<Number> => {
  yield start
  yield start + 1
  yield end
}

values = counter(3, 5)`,
  },
  {
    id: 'error-recovery',
    title: 'Try, throw, and catch',
    code: `message = try {
  throw {
    tag: 'validation_error',
    message: 'That value is not valid',
  }
} catch ({ message }) {
  message
}`,
  },
  {
    id: 'result-values',
    title: 'Result-based errors',
    code: `import Number from 'std:number'
import Result from 'std:result'
import String from 'std:string'

parsePort = (text: String) => {
  if (String.isDigits(text)) {
    Result.ok(Number.parse(text))
  } else {
    Result.error('Port must contain digits only')
  }
}

port = parsePort('8080')`,
  },
  {
    id: 'immutable-objects',
    title: 'Immutable object composition',
    code: `import Object from 'std:object'

baseUser = {
  id: 'user-1',
  name: 'Ada',
}

activeUser = Object.spread(baseUser, {
  active: true,
  role: 'admin',
})`,
  },
  {
    id: 'string-transformations',
    title: 'String transformations',
    code: `import String from 'std:string'

rawName = '  Grace Hopper  '
normalizedName = rawName
  |> String.trim
  |> String.lowercase

displayName = String.uppercase(normalizedName)`,
  },
  {
    id: 'json',
    title: 'JSON serialization',
    code: `import Json from 'std:json'

release = {
  name: 'FScript',
  stable: true,
  features: ['types', 'pipes', 'effects'],
}

json = Json.jsonToPrettyString(release)`,
  },
  {
    id: 'async-defer',
    title: 'Async tasks and defer',
    code: `import Task from 'std:task'

// Effects start eagerly; defer makes delayed work explicit.
// FScript coordinates tasks without async/await syntax.
primary = Task.spawn((): Number => 40 + 2)
backup = Task.defer((): Number => 7 * 6)

firstFinished = Task.race([primary, backup])
allResults = Task.all([primary, backup])

summary = {
  firstFinished: firstFinished,
  allResults: allResults,
  forcedAgain: Task.force(backup),
}`,
  },
];
