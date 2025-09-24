<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import * as z from 'zod'

const schema = z.object({
  url: z.url('Please enter a valid URL (e.g. https://example.com)')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  url: undefined,
})

const onSubmit = async (event: FormSubmitEvent<Schema>) => {
  console.log(event.data);
}
</script>

<template>
  <div class="bg-white w-full flex flex-col gap-6 px-12 py-16 rounded-2xl">
    <h1 class="font-semibold text-2xl text-gray-800">Make Your Link Short &amp; Simple</h1>

    <UForm :schema="schema" :state="state" class="space-y-4" @submit.prevent="onSubmit">
      <UFormField label="Shorten a long URL" name="url">
        <UInput v-model="state.url" size="lg" placeholder="Paste your link here" class="w-full" />
      </UFormField>

      <UButton type="submit">
        Shorten URL
      </UButton>
    </UForm>
  </div>
</template>
