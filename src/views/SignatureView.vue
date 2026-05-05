<script lang="ts" setup>
import SignaturePad from '@/components/SignaturePad.vue'
import { Device } from '@capacitor/device'
import { Directory, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { Download, Eraser, Palette, Pen } from 'lucide-vue-next'
import { ref } from 'vue'

const signaturePadRef = ref<InstanceType<typeof SignaturePad> | null>(null)
const hasSignature = ref(false)
const penColor = ref('#1a1a2e')
const penWidth = ref(2.5)
const backgroundColor = ref('#ffffff')
const showSettings = ref(false)
const downloadFormat = ref<'png' | 'jpeg'>('png')

const penColors = ['#1a1a2e', '#0f3460', '#e94560', '#16213e', '#533483', '#2b2d42']
const bgColors = ['#ffffff', '#f8f9fa', '#fff3cd', '#d1ecf1', '#f5f5f5', '#e8f5e9']
const penWidths = [1.5, 2.5, 3.5, 5, 7]

function onSignatureChange(hasSig: boolean) {
  hasSignature.value = hasSig
}

function clearSignature() {
  signaturePadRef.value?.clear()
}

const isSaving = ref(false)

async function downloadSignature() {
  if (!signaturePadRef.value || signaturePadRef.value.isEmpty() || isSaving.value) return

  isSaving.value = true
  try {
    const mimeType = downloadFormat.value === 'jpeg' ? 'image/jpeg' : 'image/png'
    const dataUrl = signaturePadRef.value.toDataURL(mimeType)
    if (!dataUrl) return

    const base64Data = dataUrl.split(',')[1]!
    const fileName = `signature-${Date.now()}.${downloadFormat.value}`

    const info = await Device.getInfo()

    if (info.platform === 'web') {
      // Fallback for web: use anchor download
      const link = document.createElement('a')
      link.download = fileName
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else {
      // Native: write to filesystem then share
      const result = await Filesystem.writeFile({
        path: fileName,
        data: base64Data,
        directory: Directory.Cache,
      })

      await Share.share({
        title: 'Signature',
        text: 'Here is my signature',
        url: result.uri,
        dialogTitle: 'Save or share your signature',
      })
    }
  } catch (e) {
    console.error('Failed to save signature:', e)
  } finally {
    isSaving.value = false
  }
}

function toggleSettings() {
  showSettings.value = !showSettings.value
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-gray-50">
    <!-- Header -->
    <header class="border-b border-gray-200 bg-white px-4 py-4 shadow-sm">
      <div class="mx-auto max-w-2xl">
        <h1 class="text-2xl font-bold text-gray-900">Signature Capture</h1>
        <p class="mt-0.5 text-sm text-gray-500">Draw your signature below, then download it</p>
      </div>
    </header>

    <!-- Main content -->
    <main class="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 p-4">
      <!-- Signature canvas area -->
      <div class="flex flex-1 flex-col gap-3">
        <div
          class="relative flex-1 overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-white shadow-inner transition-colors"
          :class="{ 'border-blue-400': hasSignature }"
          style="min-height: 280px"
        >
          <SignaturePad
            ref="signaturePadRef"
            :pen-color="penColor"
            :pen-width="penWidth"
            :background-color="backgroundColor"
            @change="onSignatureChange"
          />

          <!-- Guideline -->
          <div
            class="pointer-events-none absolute right-8 bottom-16 left-8 border-b border-gray-300"
          />
          <span
            class="pointer-events-none absolute bottom-[68px] left-8 text-[10px] font-medium tracking-wider text-gray-300 uppercase"
            >Sign here</span
          >

          <!-- Empty state overlay -->
          <div
            v-if="!hasSignature"
            class="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div class="text-center opacity-40">
              <Pen class="mx-auto mb-2 size-8 text-gray-400" />
              <p class="text-sm text-gray-500">Draw your signature</p>
            </div>
          </div>
        </div>

        <!-- Action buttons -->
        <div class="flex gap-2">
          <button
            @click="clearSignature"
            class="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 active:bg-gray-100"
          >
            <Eraser class="size-4" />
            Clear
          </button>
          <button
            @click="toggleSettings"
            class="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 active:bg-gray-100"
            :class="{ 'border-blue-400 bg-blue-50': showSettings }"
          >
            <Palette class="size-4" />
          </button>
          <button
            @click="downloadSignature"
            :disabled="!hasSignature || isSaving"
            class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download class="size-4" />
            {{ isSaving ? 'Saving...' : 'Download' }}
          </button>
        </div>
      </div>

      <!-- Settings panel -->
      <Transition
        enter-active-class="transition-all duration-200 ease-out"
        leave-active-class="transition-all duration-150 ease-in"
        enter-from-class="opacity-0 -translate-y-2"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="showSettings"
          class="space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
        >
          <!-- Pen color -->
          <div>
            <label class="mb-2 block text-xs font-semibold tracking-wide text-gray-500 uppercase"
              >Pen Color</label
            >
            <div class="flex gap-2">
              <button
                v-for="color in penColors"
                :key="color"
                @click="penColor = color"
                class="size-8 rounded-full border-2 transition-transform hover:scale-110"
                :class="penColor === color ? 'border-blue-500 scale-110' : 'border-gray-200'"
                :style="{ backgroundColor: color }"
              />
            </div>
          </div>

          <!-- Pen width -->
          <div>
            <label class="mb-2 block text-xs font-semibold tracking-wide text-gray-500 uppercase"
              >Pen Width</label
            >
            <div class="flex items-center gap-3">
              <button
                v-for="w in penWidths"
                :key="w"
                @click="penWidth = w"
                class="flex size-10 items-center justify-center rounded-lg border-2 transition-transform hover:scale-105"
                :class="
                  penWidth === w
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                "
              >
                <span
                  class="rounded-full bg-gray-800"
                  :style="{ width: `${w * 3}px`, height: `${w * 3}px` }"
                />
              </button>
            </div>
          </div>

          <!-- Background color -->
          <div>
            <label class="mb-2 block text-xs font-semibold tracking-wide text-gray-500 uppercase"
              >Background</label
            >
            <div class="flex gap-2">
              <button
                v-for="color in bgColors"
                :key="color"
                @click="backgroundColor = color"
                class="size-8 rounded-full border-2 transition-transform hover:scale-110"
                :class="
                  backgroundColor === color ? 'border-blue-500 scale-110' : 'border-gray-300'
                "
                :style="{ backgroundColor: color }"
              />
            </div>
          </div>

          <!-- Download format -->
          <div>
            <label class="mb-2 block text-xs font-semibold tracking-wide text-gray-500 uppercase"
              >Download Format</label
            >
            <div class="flex gap-2">
              <button
                @click="downloadFormat = 'png'"
                class="rounded-lg border-2 px-4 py-2 text-sm font-medium transition-colors"
                :class="
                  downloadFormat === 'png'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                "
              >
                PNG (transparent-friendly)
              </button>
              <button
                @click="downloadFormat = 'jpeg'"
                class="rounded-lg border-2 px-4 py-2 text-sm font-medium transition-colors"
                :class="
                  downloadFormat === 'jpeg'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                "
              >
                JPEG (smaller file)
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </main>
  </div>
</template>
