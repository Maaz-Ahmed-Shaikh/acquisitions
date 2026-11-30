process.env.NODE_ENV ??= 'test';
process.env.DATABASE_URL ??=
  'postgresql://ci:ci@127.0.0.1:5432/acquisitions_test?sslmode=disable';
process.env.JWT_SECRET ??= 'ci-test-jwt-secret';
process.env.ARCJET_KEY ??= 'ajkey_test_placeholder';
