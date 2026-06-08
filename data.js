/* Roadmap data — all phases, topics, projects, and monthly plan */

const STATUS_OPTIONS = [
  { value: 'not-started', label: 'Not Started', color: '#64748b' },
  { value: 'learning', label: 'Learning', color: '#3b82f6' },
  { value: 'practicing', label: 'Practicing', color: '#f59e0b' },
  { value: 'interview-ready', label: 'Interview Ready', color: '#22c55e' }
];

const MANDATORY_HANDS_ON = [
  { id: 'ho-core-java', label: 'Core Java', phaseId: 'phase-1' },
  { id: 'ho-collections', label: 'Collections', phaseId: 'phase-1', topicFilter: ['list', 'set', 'map', 'hashmap', 'concurrenthashmap'] },
  { id: 'ho-java8', label: 'Java 8', phaseId: 'phase-1', topicFilter: ['java8', 'lambda', 'functional-interfaces', 'stream-api', 'optional'] },
  { id: 'ho-multithreading', label: 'Multithreading', phaseId: 'phase-1', topicFilter: ['multithreading', 'executor', 'completablefuture'] },
  { id: 'ho-postgresql', label: 'PostgreSQL', phaseId: 'phase-2' },
  { id: 'ho-spring-boot', label: 'Spring Boot', phaseId: 'phase-3' },
  { id: 'ho-rest-apis', label: 'REST APIs', phaseId: 'phase-4' },
  { id: 'ho-jpa', label: 'JPA/Hibernate', phaseId: 'phase-5' },
  { id: 'ho-eureka', label: 'Eureka', phaseId: 'phase-7', topicFilter: ['eureka'] },
  { id: 'ho-api-gateway', label: 'API Gateway', phaseId: 'phase-7', topicFilter: ['api-gateway'] },
  { id: 'ho-docker', label: 'Docker', phaseId: 'phase-8' }
];

const THEORY_FOCUS = [
  { id: 'tf-microservices', label: 'Microservices Concepts', phaseId: 'phase-6' },
  { id: 'tf-kubernetes', label: 'Kubernetes Basics', phaseId: 'phase-9' }
];

const PROJECTS = [
  {
    id: 'project-1',
    title: 'Project 1: Monolithic Backend',
    subtitle: 'Foundation — single deployable Spring Boot application',
    features: [
      'Authentication',
      'User Management',
      'Product Management',
      'Order Management',
      'JWT Security',
      'Exception Handling',
      'Logging',
      'PostgreSQL'
    ],
    milestones: [
      { id: 'p1-auth', label: 'Authentication & JWT' },
      { id: 'p1-users', label: 'User Management CRUD' },
      { id: 'p1-products', label: 'Product Management' },
      { id: 'p1-orders', label: 'Order Management' },
      { id: 'p1-exceptions', label: 'Global Exception Handling' },
      { id: 'p1-logging', label: 'Structured Logging' },
      { id: 'p1-db', label: 'PostgreSQL Integration' },
      { id: 'p1-complete', label: 'Project Complete' }
    ]
  },
  {
    id: 'project-2',
    title: 'Project 2: Microservices Conversion',
    subtitle: 'Scale — decompose monolith into distributed services',
    services: ['User Service', 'Product Service', 'Order Service'],
    additions: ['Eureka', 'API Gateway', 'OpenFeign', 'Config Server', 'Docker'],
    milestones: [
      { id: 'p2-user-svc', label: 'User Service extracted' },
      { id: 'p2-product-svc', label: 'Product Service extracted' },
      { id: 'p2-order-svc', label: 'Order Service extracted' },
      { id: 'p2-eureka', label: 'Eureka Service Discovery' },
      { id: 'p2-gateway', label: 'API Gateway routing' },
      { id: 'p2-feign', label: 'OpenFeign inter-service calls' },
      { id: 'p2-config', label: 'Config Server setup' },
      { id: 'p2-docker', label: 'Dockerized all services' },
      { id: 'p2-complete', label: 'Project Complete' }
    ]
  }
];

const MONTHLY_PLAN = [
  {
    month: 1,
    title: 'Month 1',
    focus: 'Core Java & SQL Foundations',
    topics: ['Core Java', 'Collections', 'Java 8', 'Multithreading', 'SQL'],
    goals: [
      'Complete OOP through JVM fundamentals',
      'Write collection-heavy practice programs',
      'Build multithreaded mini projects',
      'Master SQL joins, indexes, and transactions'
    ]
  },
  {
    month: 2,
    title: 'Month 2',
    focus: 'Spring Boot & Data Layer',
    topics: ['Spring Boot', 'REST APIs', 'JPA/Hibernate'],
    goals: [
      'Build REST controllers with validation',
      'Implement Spring Data JPA repositories',
      'Start Project 1 monolithic backend',
      'Handle exceptions and transactions properly'
    ]
  },
  {
    month: 3,
    title: 'Month 3',
    focus: 'Distributed Systems & Containers',
    topics: ['Microservices', 'Spring Cloud', 'Docker'],
    goals: [
      'Understand microservices trade-offs deeply',
      'Add Eureka, Gateway, and OpenFeign',
      'Containerize Spring Boot and PostgreSQL',
      'Begin Project 2 conversion'
    ]
  },
  {
    month: 4,
    title: 'Month 4',
    focus: 'Interview & Job Search',
    topics: ['Project Building', 'Mock Interviews', 'Resume Preparation', 'Job Applications'],
    goals: [
      'Polish both capstone projects on GitHub',
      'Do 10+ mock interviews (Java + System Design lite)',
      'Tailor resume for backend/Spring Boot roles',
      'Apply to product companies, startups, and service firms'
    ]
  }
];

function topicLearn(name, domain) {
  return {
    what: `${name} is a core concept in ${domain}. It defines how you structure, reason about, and implement backend systems using Java and related ecosystem tools.`,
    why: `It was introduced to solve real engineering problems: reducing complexity, improving maintainability, enabling scalability, and providing predictable patterns that teams can rely on in production codebases.`,
    how: `Internally, the JVM/runtime or framework applies well-defined rules — memory layout, lifecycle hooks, dispatch mechanisms, or query plans — so behavior stays consistent across environments when you follow established conventions.`,
    when: `Use it when building production backend features: APIs, data access, concurrency, or deployment pipelines where correctness, performance, and team readability matter.`,
    alternatives: `Alternatives depend on context — other languages/frameworks, lower-level APIs, or different architectural patterns. Know trade-offs: simplicity vs flexibility, performance vs developer speed.`
  };
}

const PHASES = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Core Java',
    icon: '☕',
    topics: [
      { id: 'oop', name: 'OOP', learn: { what: 'Object-Oriented Programming organizes code around objects that combine data (fields) and behavior (methods).', why: 'It models real-world entities, reduces spaghetti code, and enables reuse through inheritance and polymorphism.', how: 'Classes define blueprints; objects are instances on the heap. Method dispatch uses virtual method tables for polymorphic calls.', when: 'Use OOP for domain modeling in backend services — entities, services, repositories, DTOs.', alternatives: 'Functional programming (lambdas, immutability), procedural style for scripts.' } },
      { id: 'classes-objects', name: 'Classes and Objects', learn: { what: 'A class is a template; an object is a runtime instance with its own state.', why: 'Encapsulates related data and operations into a single unit.', how: 'new allocates heap memory; constructor initializes fields; references point to object headers.', when: 'Every Java backend class — controllers, entities, services.', alternatives: 'Records (Java 16+) for immutable data carriers.' } },
      { id: 'inheritance', name: 'Inheritance', learn: { what: 'Mechanism where a child class acquires fields and methods from a parent class.', why: 'Promotes code reuse and establishes is-a relationships.', how: 'Single inheritance in Java; super() chains constructors; method overriding uses dynamic dispatch.', when: 'Shared base behavior — e.g., BaseEntity with id/timestamps.', alternatives: 'Composition over inheritance — prefer has-a over is-a.' } },
      { id: 'polymorphism', name: 'Polymorphism', learn: { what: 'Same interface, different implementations — one reference type, many runtime types.', why: 'Enables flexible, extensible code (Strategy pattern, plugin architectures).', how: 'Runtime polymorphism via method overriding; compile-time via method overloading.', when: 'Payment processors, notification channels, repository abstractions.', alternatives: 'Switch statements (less extensible), functional interfaces.' } },
      { id: 'encapsulation', name: 'Encapsulation', learn: { what: 'Bundling data with methods that control access via visibility modifiers.', why: 'Protects invariants, hides implementation details, reduces coupling.', how: 'private fields + public getters/setters; validation in setters.', when: 'Always — never expose mutable state directly in domain models.', alternatives: 'Package-private access, immutable objects with factory methods.' } },
      { id: 'abstraction', name: 'Abstraction', learn: { what: 'Hiding complex implementation while exposing only essential behavior.', why: 'Reduces cognitive load; consumers depend on contracts not internals.', how: 'Abstract classes and interfaces define contracts; concrete classes implement details.', when: 'Service interfaces, repository layers, external API clients.', alternatives: 'Direct concrete dependencies (tighter coupling).' } },
      { id: 'interfaces', name: 'Interfaces', learn: { what: 'A contract specifying methods a class must implement — supports multiple inheritance of type.', why: 'Decouples API from implementation; enables testing with mocks.', how: 'Java 8+ default/static methods; implemented classes must satisfy contract at compile time.', when: 'Repository interfaces, service contracts, callback handlers.', alternatives: 'Abstract classes (when shared state needed), functional interfaces for lambdas.' } },
      { id: 'abstract-classes', name: 'Abstract Classes', learn: { what: 'Classes that cannot be instantiated; may contain abstract and concrete methods.', why: 'Share common code while forcing subclasses to implement specific behavior.', how: 'extends keyword; abstract methods resolved at subclass compile time.', when: 'Template Method pattern — base service with hooks.', alternatives: 'Interfaces with default methods (preferred in modern Java).' } },
      { id: 'collections', name: 'Collections Framework', learn: { what: 'Unified architecture (interfaces + implementations) for storing and manipulating groups of objects.', why: 'Standardized APIs replace ad-hoc arrays; interchangeable implementations.', how: 'Interface hierarchy: Collection → List/Set/Queue; Map separate. Iterator pattern for traversal.', when: 'Any in-memory data structure in business logic.', alternatives: 'Raw arrays (fixed size), third-party libraries (Guava, Eclipse Collections).' } },
      { id: 'list', name: 'List', learn: { what: 'Ordered collection allowing duplicates — ArrayList, LinkedList, Vector.', why: 'Sequential access, indexing, and ordered processing of elements.', how: 'ArrayList: dynamic array with amortized O(1) append. LinkedList: doubly-linked nodes O(1) insert, O(n) random access.', when: 'Ordered collections — DTO lists, paginated results in memory.', alternatives: 'Set when uniqueness matters; arrays for primitive performance.' } },
      { id: 'set', name: 'Set', learn: { what: 'Collection with no duplicate elements — HashSet, LinkedHashSet, TreeSet.', why: 'Uniqueness constraints, fast membership tests.', how: 'HashSet uses hash table O(1) avg; TreeSet uses red-black tree O(log n) sorted.', when: 'Distinct IDs, deduplication, membership checks.', alternatives: 'List + contains check (O(n)); Bloom filter for probabilistic membership.' } },
      { id: 'map', name: 'Map', learn: { what: 'Key-value pairs — HashMap, LinkedHashMap, TreeMap, Hashtable.', why: 'Fast lookup by key — caches, indexes, configuration maps.', how: 'Hash-based buckets; collision handling via chaining or treeification (Java 8+).', when: 'Lookup tables, grouping, caching layers.', alternatives: 'Database queries, ConcurrentHashMap for thread-safe maps.' } },
      { id: 'hashmap', name: 'HashMap Internal Working', learn: { what: 'Hash table implementation using array of buckets, hash codes, and equals for key lookup.', why: 'Default choice for single-threaded key-value storage with O(1) average performance.', how: 'hash(key) → bucket index; collisions chained as linked list or tree when bucket > 8 nodes; load factor 0.75 triggers resize.', when: 'In-memory maps in request handling — not thread-safe without external sync.', alternatives: 'ConcurrentHashMap, LinkedHashMap for insertion order, TreeMap for sorted keys.' } },
      { id: 'concurrenthashmap', name: 'ConcurrentHashMap', learn: { what: 'Thread-safe HashMap using segment/bucket-level locking and CAS operations.', why: 'Safe concurrent reads/writes without synchronizing entire map.', how: 'Java 8+: synchronized on bucket head + volatile reads; size computed via baseCount + counter cells.', when: 'Shared caches, registries, concurrent request context maps.', alternatives: 'Collections.synchronizedMap (coarse lock), Redis for distributed cache.' } },
      { id: 'string', name: 'String', learn: { what: 'Immutable sequence of characters stored in the string pool (interning).', why: 'Immutability enables thread safety, caching, and security (e.g., passwords).', how: 'char[] internal (compact strings in Java 9+); literal pooling in Metaspace/heap.', when: 'Identifiers, constants, API keys in config — avoid concatenation in loops.', alternatives: 'StringBuilder for mutable building, char[] for low-level ops.' } },
      { id: 'stringbuilder', name: 'StringBuilder', learn: { what: 'Mutable, non-synchronized character sequence for efficient string building.', why: 'Avoids creating many intermediate String objects during concatenation.', how: 'Internal expandable char array; amortized doubling on capacity exceeded.', when: 'Building SQL, JSON, log messages in loops — single-threaded contexts.', alternatives: 'StringBuffer (thread-safe, slower), String.join, text blocks (Java 15+).' } },
      { id: 'stringbuffer', name: 'StringBuffer', learn: { what: 'Thread-safe mutable string builder — methods synchronized.', why: 'Legacy thread-safe string building before concurrent alternatives.', how: 'Same as StringBuilder but synchronized methods — serializes access.', when: 'Rarely in modern code — prefer StringBuilder or concurrent structures.', alternatives: 'StringBuilder + local scope, StringJoiner, formatted logging APIs.' } },
      { id: 'exception-handling', name: 'Exception Handling', learn: { what: 'Mechanism to detect and respond to runtime errors via try-catch-finally and throw.', why: 'Separates error handling from business logic; enables graceful failure.', how: 'Exception objects propagate stack unwinding; checked vs unchecked hierarchy.', when: 'Service boundaries, REST error mapping, resource cleanup in finally/try-with-resources.', alternatives: 'Result/Either types (Vavr), error codes — Spring uses @ControllerAdvice.' } },
      { id: 'generics', name: 'Generics', learn: { what: 'Parameterized types providing compile-time type safety — List<String>, Map<K,V>.', why: 'Eliminates casts and ClassCastException at runtime; clearer APIs.', how: 'Type erasure — generic info removed at bytecode; bridges handle polymorphism.', when: 'Repositories, DTOs, utility methods — always prefer typed collections.', alternatives: 'Raw types (avoid), Object casting (unsafe).' } },
      { id: 'java8', name: 'Java 8 Features', learn: { what: 'Major release: lambdas, streams, optional, new date/time API, default interface methods.', why: 'Functional-style programming in Java; cleaner collection processing.', how: 'invokedynamic for lambda bytecode; Stream pipeline lazy evaluation.', when: 'Modern Java codebases — essential for interviews and Spring code.', alternatives: 'Imperative loops (still valid for simple cases or performance-critical paths).' } },
      { id: 'lambda', name: 'Lambda', learn: { what: 'Anonymous functions — (params) -> expression enabling functional programming.', why: 'Concise callbacks, event handlers, stream operations.', how: 'Captured variables must be effectively final; desugared to invokedynamic + functional interface.', when: 'Stream filters/maps, CompletableFuture callbacks, custom @FunctionalInterface.', alternatives: 'Anonymous inner classes (verbose), method references.' } },
      { id: 'functional-interfaces', name: 'Functional Interfaces', learn: { what: 'Single abstract method interfaces — @FunctionalInterface (Predicate, Function, Consumer).', why: 'Target type for lambdas and method references.', how: 'SAM + optional default/static methods; java.util.function package.', when: 'Stream operations, strategy injection, event listeners.', alternatives: 'Regular interfaces with one method (without annotation).' } },
      { id: 'stream-api', name: 'Stream API', learn: { what: 'Declarative pipeline for processing collections — filter, map, reduce, collect.', why: 'Readable data transformations; potential parallelization.', how: 'Lazy intermediate ops; terminal ops trigger evaluation; spliterator for traversal.', when: 'In-memory transformations — not for I/O or side-effect heavy logic.', alternatives: 'for-loops, parallel streams (use cautiously), reactive streams (Project Reactor).' } },
      { id: 'optional', name: 'Optional', learn: { what: 'Container that may or may not contain a non-null value — avoids null returns.', why: 'Explicit absence signaling; reduces NullPointerException.', how: 'Wrapper with isPresent, orElse, map, flatMap — never use as field or parameter abuse.', when: 'Return types from findById-style repository methods.', alternatives: 'Nullable return + documentation, Vavr Option, throwing exception when not found.' } },
      { id: 'multithreading', name: 'Multithreading', learn: { what: 'Concurrent execution of multiple threads within one JVM process.', why: 'Utilize multi-core CPUs; responsive servers handling parallel requests.', how: 'Thread stacks, shared heap, synchronized/volatile for visibility and atomicity.', when: 'Background tasks, parallel batch processing — Spring handles request threads.', alternatives: 'Virtual threads (Java 21+), async reactive models, process-level scaling.' } },
      { id: 'executor', name: 'Executor Framework', learn: { what: 'High-level API for thread pool management — ExecutorService, ThreadPoolExecutor.', why: 'Avoids raw Thread creation overhead; controls concurrency bounds.', how: 'Work queue + pool threads; rejection policies (Abort, CallerRuns, Discard).', when: 'Async email sending, parallel API calls, scheduled tasks.', alternatives: 'ForkJoinPool, @Async in Spring, CompletableFuture default pool.' } },
      { id: 'completablefuture', name: 'CompletableFuture', learn: { what: 'Non-blocking composable async computation with chaining — thenApply, thenCompose, allOf.', why: 'Clean async pipelines without callback hell.', how: 'CompletionStage implementation; runs on ForkJoinPool.commonPool() by default.', when: 'Parallel external API aggregation, async service orchestration.', alternatives: 'Future (less composable), Project Reactor Mono/Flux, virtual threads blocking style.' } },
      { id: 'jvm', name: 'JVM', learn: { what: 'Java Virtual Machine — executes bytecode, manages memory, JIT compilation.', why: 'Write once run anywhere; abstraction over OS/hardware.', how: 'ClassLoader loads .class → bytecode verifier → interpreter + JIT (C1/C2) → native code.', when: 'Interview discussions on performance tuning, GC, class loading issues.', alternatives: 'GraalVM native image, other JVM languages (Kotlin, Scala).' } },
      { id: 'jdk', name: 'JDK', learn: { what: 'Java Development Kit — compiler (javac), tools, JRE for building and running Java apps.', why: 'Complete toolkit for development.', how: 'Modules (Java 9+), jlink for custom runtimes, jshell REPL.', when: 'Local dev, CI build pipelines — know difference from JRE.', alternatives: 'GraalVM JDK, Amazon Corretto, Eclipse Temurin distributions.' } },
      { id: 'jre', name: 'JRE', learn: { what: 'Java Runtime Environment — JVM + core libraries to run Java applications.', why: 'Smaller footprint for deployment (historically — now often full JRE in JDK).', how: 'Bundled with JDK; Docker images often use JRE-only or distroless variants.', when: 'Production containers where compilation not needed.', alternatives: 'jlink custom runtime, native compiled binaries.' } },
      { id: 'memory-management', name: 'Memory Management', learn: { what: 'JVM memory areas: heap (young/old gen), metaspace, stack, PC registers, native memory.', why: 'Understanding prevents OOM, leaks, and tuning issues in production.', how: 'Eden/Survivor promotion; metaspace for class metadata; stack per thread for frames.', when: 'Debugging memory leaks, sizing containers, heap dump analysis.', alternatives: 'Off-heap (DirectByteBuffer), external caches (Redis).' } },
      { id: 'gc', name: 'Garbage Collection', learn: { what: 'Automatic reclamation of unreachable objects — G1, ZGC, Shenandoah collectors.', why: 'Developer productivity vs manual memory management (C/C++).', how: 'Mark-sweep-compact cycles; generational hypothesis; STW pauses vary by collector.', when: 'Tuning -Xmx/-Xms, choosing collector for latency vs throughput workloads.', alternatives: 'Manual management (native code), RC (Rust) — not in standard Java.' } }
    ]
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'SQL & PostgreSQL',
    icon: '🗄️',
    topics: [
      { id: 'crud', name: 'CRUD', learn: topicLearn('CRUD operations', 'relational databases') },
      { id: 'joins', name: 'Joins', learn: { what: 'Combine rows from multiple tables based on related columns — INNER, LEFT, RIGHT, FULL, CROSS.', why: 'Normalized schemas require joining to assemble complete views.', how: 'Query planner chooses nested loop, hash join, or merge join based on stats and indexes.', when: 'Fetching orders with users, products with categories — core backend skill.', alternatives: 'Denormalization, application-side joins, GraphQL dataloaders.' } },
      { id: 'subqueries', name: 'Subqueries', learn: topicLearn('Subqueries', 'SQL') },
      { id: 'group-by', name: 'Group By', learn: topicLearn('GROUP BY aggregations', 'SQL analytics') },
      { id: 'having', name: 'Having', learn: topicLearn('HAVING clause', 'filtered aggregations') },
      { id: 'window-functions', name: 'Window Functions', learn: { what: 'Perform calculations across row sets related to current row — ROW_NUMBER, RANK, LAG, LEAD.', why: 'Analytics without self-joins; running totals and rankings.', how: 'OVER (PARTITION BY ... ORDER BY ...) defines window frame.', when: 'Reporting APIs, pagination with rank, deduplication patterns.', alternatives: 'Application-layer computation, materialized views.' } },
      { id: 'indexes', name: 'Indexes', learn: { what: 'Data structures (B-tree, Hash, GiST) speeding up lookups at write/storage cost.', why: 'Query performance on large tables — critical for production APIs.', how: 'PostgreSQL B-tree default; partial and composite indexes; EXPLAIN ANALYZE plans.', when: 'Foreign keys, frequently filtered/sorted columns.', alternatives: 'Denormalization, caching, read replicas.' } },
      { id: 'views', name: 'Views', learn: topicLearn('Views', 'virtual tables') },
      { id: 'constraints', name: 'Constraints', learn: { what: 'Rules enforcing data integrity — PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK.', why: 'Database-level guarantees beyond application validation.', how: 'Enforced on INSERT/UPDATE; FK triggers index recommendations.', when: 'Schema design for all production tables.', alternatives: 'Application-only validation (weaker guarantees).' } },
      { id: 'transactions', name: 'Transactions', learn: { what: 'Atomic unit of work — all statements succeed or all roll back.', why: 'Consistency when multiple writes must succeed together (transfer funds).', how: 'BEGIN/COMMIT/ROLLBACK; isolation levels control visibility of concurrent changes.', when: 'Order creation + inventory decrement; Spring @Transactional.', alternatives: 'Saga pattern for distributed transactions.' } },
      { id: 'acid', name: 'ACID', learn: { what: 'Atomicity, Consistency, Isolation, Durability — transactional guarantees.', why: 'Foundation of reliable relational databases.', how: 'WAL for durability; MVCC for isolation in PostgreSQL.', when: 'Interview staple — explain each property with examples.', alternatives: 'BASE in NoSQL (eventual consistency trade-offs).' } },
      { id: 'locks', name: 'Locks', learn: { what: 'Concurrency control — row-level, table-level, advisory locks in PostgreSQL.', why: 'Prevent lost updates and inconsistent reads under concurrency.', how: 'MVCC + explicit SELECT FOR UPDATE; deadlock detection and rollback.', when: 'High-contention updates, inventory reservation.', alternatives: 'Optimistic locking (version column), serializable isolation.' } }
    ]
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Spring Boot',
    icon: '🌱',
    topics: [
      { id: 'ioc', name: 'IOC', learn: { what: 'Inversion of Control — framework creates and wires objects instead of new keyword.', why: 'Loose coupling, testability, centralized configuration.', how: 'ApplicationContext holds bean definitions; dependency graph resolved at startup.', when: 'All Spring applications — core paradigm.', alternatives: 'Manual DI, Guice, CDI (Jakarta EE).' } },
      { id: 'di', name: 'Dependency Injection', learn: { what: 'Providing dependencies to objects via constructor, setter, or field injection.', why: 'Classes depend on abstractions; easy mocking in tests.', how: '@Autowired resolves by type/name; constructor injection preferred.', when: 'Service → Repository wiring in layered architecture.', alternatives: 'Service locator pattern (anti-pattern in Spring).' } },
      { id: 'bean-lifecycle', name: 'Bean Lifecycle', learn: topicLearn('Spring Bean Lifecycle', 'Spring IoC container') },
      { id: 'component-scan', name: 'Component Scan', learn: topicLearn('Component Scanning', 'Spring Boot auto-configuration') },
      { id: 'spring-mvc', name: 'Spring MVC', learn: { what: 'Web framework — DispatcherServlet, HandlerMapping, Controller, View resolution.', why: 'Structured request handling for web apps and REST APIs.', how: 'Front controller pattern; @RequestMapping maps URLs to handler methods.', when: 'Building REST endpoints in Spring Boot.', alternatives: 'WebFlux (reactive), JAX-RS (Jersey).' } },
      { id: 'rest-controllers', name: 'REST Controllers', learn: topicLearn('REST Controllers', 'Spring MVC') },
      { id: 'validation', name: 'Validation', learn: { what: 'Bean Validation (JSR-380) — @NotNull, @Size, @Email with @Valid on request bodies.', why: 'Declarative input validation at API boundary.', how: 'Hibernate Validator implements spec; MethodValidationPostProcessor for service layer.', when: 'All public API DTOs accepting user input.', alternatives: 'Manual if-checks, custom validators, JSON schema validation.' } },
      { id: 'spring-exceptions', name: 'Exception Handling', learn: topicLearn('Spring Exception Handling', '@ControllerAdvice') },
      { id: 'profiles', name: 'Profiles', learn: topicLearn('Spring Profiles', 'environment-specific configuration') },
      { id: 'configuration', name: 'Configuration', learn: { what: 'Externalized config via application.yml, @ConfigurationProperties, @Value.', why: 'Same codebase across dev/staging/prod with different settings.', how: 'PropertySource hierarchy; relaxed binding for kebab-case to camelCase.', when: 'Database URLs, feature flags, third-party API keys.', alternatives: 'Spring Cloud Config Server for centralized config.' } },
      { id: 'spring-data-jpa', name: 'Spring Data JPA', learn: topicLearn('Spring Data JPA', 'repository abstraction') },
      { id: 'spring-transactions', name: 'Transactions', learn: { what: '@Transactional declarative transaction management via AOP proxies.', why: 'Consistent data operations without manual commit/rollback.', how: 'Proxy intercepts method; propagation and isolation attributes control behavior.', when: 'Service layer methods modifying multiple entities.', alternatives: 'Programmatic TransactionTemplate, manual EntityManager transactions.' } }
    ]
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'REST APIs',
    icon: '🔗',
    topics: [
      { id: 'get', name: 'GET', learn: { what: 'HTTP method to retrieve resources — safe and idempotent.', why: 'Read operations without side effects.', how: 'Query params for filters; cacheable by intermediaries.', when: 'Fetching users, products, lists with pagination.', alternatives: 'GraphQL queries, gRPC unary calls.' } },
      { id: 'post', name: 'POST', learn: { what: 'Create new resources or trigger actions — not idempotent.', why: 'Resource creation with server-assigned IDs.', how: 'Request body carries payload; returns 201 Created with Location header.', when: 'User registration, order placement.', alternatives: 'PUT with client-generated ID (less common).' } },
      { id: 'put', name: 'PUT', learn: topicLearn('PUT', 'full resource replacement') },
      { id: 'patch', name: 'PATCH', learn: topicLearn('PATCH', 'partial resource updates') },
      { id: 'delete', name: 'DELETE', learn: topicLearn('DELETE', 'resource removal') },
      { id: 'status-codes', name: 'Status Codes', learn: { what: 'HTTP response codes — 2xx success, 4xx client error, 5xx server error.', why: 'Standardized communication between client and server.', how: 'Spring ResponseEntity or @ResponseStatus; global handler maps exceptions.', when: 'Every API response — use precise codes (409 Conflict, 422 Unprocessable).', alternatives: 'GraphQL always 200 with errors array (different paradigm).' } },
      { id: 'pagination', name: 'Pagination', learn: topicLearn('Pagination', 'large dataset APIs') },
      { id: 'sorting', name: 'Sorting', learn: topicLearn('Sorting', 'ordered API results') },
      { id: 'filtering', name: 'Filtering', learn: topicLearn('Filtering', 'query parameter search') },
      { id: 'api-versioning', name: 'API Versioning', learn: { what: 'Strategies to evolve APIs without breaking clients — URL, header, query param.', why: 'Backward compatibility as requirements change.', how: 'v1/v2 paths or Accept header versioning; deprecation policies.', when: 'Public APIs with external consumers.', alternatives: 'Feature flags, parallel deployments.' } },
      { id: 'idempotency', name: 'Idempotency', learn: { what: 'Repeating same request produces same result — GET, PUT, DELETE idempotent; POST not.', why: 'Safe retries on network failures.', how: 'Idempotency-Key header for POST; dedup in server store.', when: 'Payment APIs, order submission with retry logic.', alternatives: 'At-least-once delivery + deduplication layer.' } }
    ]
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'JPA & Hibernate',
    icon: '📦',
    topics: [
      { id: 'orm', name: 'ORM', learn: topicLearn('ORM', 'object-relational mapping') },
      { id: 'entity', name: 'Entity', learn: topicLearn('JPA Entity', 'database table mapping') },
      { id: 'repository', name: 'Repository', learn: topicLearn('Repository pattern', 'Spring Data JPA') },
      { id: 'relationships', name: 'Relationships', learn: topicLearn('Entity Relationships', 'JPA associations') },
      { id: 'onetoone', name: 'OneToOne', learn: topicLearn('OneToOne', 'JPA association') },
      { id: 'onetomany', name: 'OneToMany', learn: topicLearn('OneToMany', 'JPA association') },
      { id: 'manytoone', name: 'ManyToOne', learn: topicLearn('ManyToOne', 'JPA association') },
      { id: 'manytomany', name: 'ManyToMany', learn: topicLearn('ManyToMany', 'JPA association') },
      { id: 'fetch-types', name: 'Fetch Types', learn: { what: 'EAGER vs LAZY loading — when associated entities are fetched from DB.', why: 'Performance control — avoid loading entire object graphs.', how: 'LAZY uses proxy; EAGER joins immediately. Default: EAGER ManyToOne, LAZY collections.', when: 'Almost always LAZY collections; fetch joins in queries when needed.', alternatives: 'DTO projections, EntityGraph, Blaze-Persistence.' } },
      { id: 'lazy-loading', name: 'Lazy Loading', learn: topicLearn('Lazy Loading', 'Hibernate proxies') },
      { id: 'cascade-types', name: 'Cascade Types', learn: topicLearn('Cascade Types', 'propagating persistence operations') },
      { id: 'n-plus-one', name: 'N+1 Problem', learn: { what: 'One query for parent list + N queries for each child association — performance killer.', why: 'Default LAZY loading in loops triggers extra SELECTs.', how: 'JOIN FETCH, @EntityGraph, batch fetching (@BatchSize).', when: 'Diagnose with Hibernate statistics or SQL logging in dev.', alternatives: 'Native queries, MyBatis for full SQL control.' } }
    ]
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Microservices',
    icon: '🧩',
    topics: [
      { id: 'monolith-vs-micro', name: 'Monolith vs Microservices', learn: topicLearn('Monolith vs Microservices', 'architecture styles') },
      { id: 'service-communication', name: 'Service Communication', learn: topicLearn('Service Communication', 'sync REST vs async messaging') },
      { id: 'db-per-service', name: 'Database Per Service', learn: topicLearn('Database Per Service', 'microservices data ownership') },
      { id: 'distributed-basics', name: 'Distributed Systems Basics', learn: topicLearn('Distributed Systems', 'CAP, consistency, partitions') },
      { id: 'ms-challenges', name: 'Microservices Challenges', learn: topicLearn('Microservices Challenges', 'operational complexity') },
      { id: 'ms-advantages', name: 'Advantages', learn: topicLearn('Microservices Advantages', 'independent scaling and deployment') },
      { id: 'ms-disadvantages', name: 'Disadvantages', learn: topicLearn('Microservices Disadvantages', 'complexity and latency') }
    ]
  },
  {
    id: 'phase-7',
    number: 7,
    title: 'Spring Cloud',
    icon: '☁️',
    topics: [
      { id: 'eureka', name: 'Eureka', learn: { what: 'Netflix service registry — services register and discover each other dynamically.', why: 'Dynamic IPs in cloud; no hardcoded service URLs.', how: 'Client-side discovery; heartbeat renewals; AP consistency model.', when: 'Multi-service Spring Cloud setups (being superseded by K8s DNS in many orgs).', alternatives: 'Consul, Kubernetes Services, AWS Cloud Map.' } },
      { id: 'api-gateway', name: 'API Gateway', learn: { what: 'Single entry point routing, auth, rate limiting to backend services.', why: 'Cross-cutting concerns in one place; hides internal topology.', how: 'Spring Cloud Gateway uses reactive filters and route predicates.', when: 'External clients accessing microservices cluster.', alternatives: 'Kong, NGINX, AWS API Gateway.' } },
      { id: 'openfeign', name: 'OpenFeign', learn: topicLearn('OpenFeign', 'declarative REST clients') },
      { id: 'config-server', name: 'Config Server', learn: topicLearn('Config Server', 'centralized configuration') },
      { id: 'circuit-breaker', name: 'Circuit Breaker', learn: { what: 'Resilience pattern — stop calling failing service; fail fast and recover gradually.', why: 'Prevent cascade failures in distributed systems.', how: 'Closed → Open → Half-Open states; Resilience4j in modern Spring.', when: 'Inter-service calls to unreliable dependencies.', alternatives: 'Bulkhead, retry with backoff, timeout policies.' } }
    ]
  },
  {
    id: 'phase-8',
    number: 8,
    title: 'Docker',
    icon: '🐳',
    topics: [
      { id: 'images', name: 'Images', learn: topicLearn('Docker Images', 'immutable application templates') },
      { id: 'containers', name: 'Containers', learn: topicLearn('Containers', 'isolated runtime instances') },
      { id: 'volumes', name: 'Volumes', learn: topicLearn('Docker Volumes', 'persistent data storage') },
      { id: 'networks', name: 'Networks', learn: topicLearn('Docker Networks', 'container communication') },
      { id: 'dockerfile', name: 'Dockerfile', learn: topicLearn('Dockerfile', 'image build instructions') },
      { id: 'build-commands', name: 'Build Commands', learn: topicLearn('Docker Build', 'docker build CLI') },
      { id: 'run-commands', name: 'Run Commands', learn: topicLearn('Docker Run', 'container lifecycle CLI') },
      { id: 'containerize-spring', name: 'Containerizing Spring Boot', learn: topicLearn('Spring Boot Docker', 'JAR in container') },
      { id: 'containerize-postgres', name: 'Containerizing PostgreSQL', learn: topicLearn('PostgreSQL Docker', 'database containers') }
    ]
  },
  {
    id: 'phase-9',
    number: 9,
    title: 'Kubernetes Basics',
    icon: '⚓',
    topics: [
      { id: 'why-k8s', name: 'Why Kubernetes', learn: topicLearn('Kubernetes', 'container orchestration at scale') },
      { id: 'pods', name: 'Pods', learn: topicLearn('Pods', 'smallest deployable K8s unit') },
      { id: 'deployments', name: 'Deployments', learn: topicLearn('Deployments', 'declarative pod management') },
      { id: 'k8s-services', name: 'Services', learn: topicLearn('Kubernetes Services', 'stable network endpoints') },
      { id: 'configmaps', name: 'ConfigMaps', learn: topicLearn('ConfigMaps', 'non-sensitive configuration') },
      { id: 'secrets', name: 'Secrets', learn: topicLearn('Secrets', 'sensitive configuration in K8s') }
    ]
  }
];

// Flatten all topics for easy lookup
function getAllTopics() {
  const topics = [];
  PHASES.forEach(phase => {
    phase.topics.forEach(topic => {
      topics.push({ ...topic, phaseId: phase.id, phaseTitle: phase.title, phaseNumber: phase.number });
    });
  });
  return topics;
}
