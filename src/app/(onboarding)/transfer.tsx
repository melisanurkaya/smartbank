import { Ionicons } from "@expo/vector-icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { Controller, useForm } from "react-hook-form"
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { z } from "zod"

import { cn } from "@/utils/cn"

const DESCRIPTION_MAX_LENGTH = 140

const schema = z.object({
  recipient: z.string().min(1, "Recipient is required"),
  amount: z.string().min(1, "Amount is required"),
  description: z
    .string()
    .max(
      DESCRIPTION_MAX_LENGTH,
      `Description must be at most ${DESCRIPTION_MAX_LENGTH} characters`,
    )
    .optional()
    .or(z.literal("")),
})

export default function Page() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting, isValid },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      recipient: "",
      amount: "",
      description: "",
    },
  })

  const descriptionValue = watch("description") ?? ""

  const onSubmit = handleSubmit(async ({ recipient, amount, description }) => {
    Alert.alert(
      "Transfer Submitted",
      `Sent ${amount} to ${recipient}${description ? ` — ${description}` : ""}`,
      [{ text: "OK", onPress: () => router.back() }],
    )
  })

  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-neutral-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View className="flex-1 pb-7 pt-1">
          <View className="h-11 w-full justify-center">
            <Pressable
              className="absolute left-0 top-0 h-11 w-11 items-center justify-center"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#2791B5" />
            </Pressable>
          </View>
          <View className="flex-1 px-4">
            <Text className="mt-1 text-[28px] font-bold text-[#132F38]">
              Send Money
            </Text>
            <Text className="mt-2 text-[13px] font-medium text-neutral-600">
              Transfer money to another account quickly and securely.
            </Text>

            <Controller
              control={control}
              name="recipient"
              render={({ field: { onChange, value, ref } }) => (
                <TextInput
                  className="mt-6 h-14 w-full rounded-xl border-[1px] border-[#E7EAEB] px-3.5"
                  placeholder="Recipient"
                  placeholderTextColor="#2B6173"
                  editable={!isSubmitting}
                  value={value}
                  onChangeText={onChange}
                  ref={ref}
                />
              )}
            />

            <Controller
              control={control}
              name="amount"
              render={({ field: { onChange, value, ref } }) => (
                <TextInput
                  className="mt-3 h-14 w-full rounded-xl border-[1px] border-[#E7EAEB] px-3.5"
                  placeholder="Amount"
                  placeholderTextColor="#2B6173"
                  keyboardType="decimal-pad"
                  editable={!isSubmitting}
                  value={value}
                  onChangeText={onChange}
                  ref={ref}
                />
              )}
            />

            <Controller
              control={control}
              name="description"
              render={({
                field: { onChange, value, ref },
                fieldState: { error },
              }) => (
                <View>
                  <TextInput
                    className={cn(
                      "mt-3 h-24 w-full rounded-xl border-[1px] px-3.5 pt-3",
                      error ? "border-red-500" : "border-[#E7EAEB]",
                    )}
                    placeholder="Description (optional)"
                    placeholderTextColor="#2B6173"
                    multiline
                    textAlignVertical="top"
                    maxLength={DESCRIPTION_MAX_LENGTH}
                    editable={!isSubmitting}
                    value={value}
                    onChangeText={onChange}
                    ref={ref}
                  />
                  <View className="mt-1 flex-row justify-between px-1">
                    {error ? (
                      <Text className="text-[11px] text-red-500">
                        {error.message}
                      </Text>
                    ) : (
                      <View />
                    )}
                    <Text
                      className={cn(
                        "text-[11px]",
                        descriptionValue.length >= DESCRIPTION_MAX_LENGTH
                          ? "text-red-500"
                          : "text-neutral-500",
                      )}
                    >
                      {descriptionValue.length}/{DESCRIPTION_MAX_LENGTH}
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>
          <View className="px-4">
            <Pressable
              disabled={isSubmitting || !isValid}
              className={cn(
                "h-12 w-full flex-row items-center justify-center gap-x-2 rounded-xl",
                isValid ? "bg-primary-500" : "bg-neutral-200",
              )}
              onPress={onSubmit}
            >
              <Text
                className={cn(
                  "text-[16px] font-bold",
                  isValid ? "text-white" : "text-neutral-400",
                )}
              >
                Send Transfer
              </Text>
              {isSubmitting && <ActivityIndicator />}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
