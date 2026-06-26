<template>
  <v-container
    id="profile"
    fluid
    tag="section"
    class="main-container pa-6 pt-4"
  >
    <v-row v-if="profile">
      <v-col cols="12">
        <validation-observer ref="observer" v-slot="{ invalid }">
          <v-form
            @submit.prevent="handleSubmit(invalid, $event)"
            name="form-profile"
          >
            <v-card flat class="px-0">
              <v-card-title class="pt-0">
                <v-toolbar flat dense>
                  <v-tabs align-with-title height="35">
                    <v-tab @click="tab = 1" class="ml-0">{{
                      $t("adminProfileTabSecurity")
                    }}</v-tab>
                    <v-tab @click="tab = 2">{{
                      $t("adminProfileTabSession")
                    }}</v-tab>
                    <v-tab @click="tab = 3">{{
                      $t("adminProfileTabAlert")
                    }}</v-tab>
                    <v-tab @click="tab = 4">{{
                      $t("adminProfileTabLog")
                    }}</v-tab>
                    <v-tab @click="tab = 5">{{
                      $t("adminProfileTabBackend")
                    }}</v-tab>
                    <v-tab @click="tab = 6">{{
                      $t("adminProfileTabCompany")
                    }}</v-tab>
                  </v-tabs>
                </v-toolbar>
                <v-spacer></v-spacer>
                <v-btn
                  color="primary"
                  dark
                  class="mr-12"
                  @click.stop="handleEdit"
                  v-if="!edit && tab < 5"
                >
                  <v-icon left> mdi-pencil </v-icon>
                  {{ $t("buttonEdit") }}
                </v-btn>
                <v-btn
                  v-if="edit && tab < 5"
                  :disabled="invalid || submitted"
                  :dark="!invalid && !submitted"
                  type="submit"
                  color="primary"
                  class="mr-4"
                >
                  <v-icon left> mdi-content-save </v-icon>
                  {{ $t("buttonSave") }}
                </v-btn>
                <v-btn
                  color="primary"
                  dark
                  class="mr-12"
                  @click.stop="handleCancel"
                  v-if="edit && tab < 5"
                >
                  <v-icon left> mdi-cancel </v-icon>
                  {{ $t("buttonCancel") }}
                </v-btn>
              </v-card-title>

              <v-card-text v-if="tab === 1">
                <v-expansion-panels v-model="securityPanel" multiple>
                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">{{
                      $t("adminProfileSecurityLockoutExpTitle")
                    }}</v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <v-switch
                            :label="$t('adminProfileSecurityLockoutSwitch')"
                            :disabled="!edit"
                            v-model="profile.UserLockout"
                            color="green"
                          ></v-switch>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.UserLockout,
                              ...rule_int_tiny,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t('adminProfileSecurityLockoutLabelFailTries')
                              "
                              :disabled="!edit || !profile.UserLockout"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_tiny', $event)"
                              @paste="handlePaste('int_tiny', $event)"
                              v-model.number="profile.UserLockoutFailTries"
                              type="number"
                              prepend-icon="mdi-numeric"
                            >
                            </v-text-field>
                          </validation-provider>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.UserLockout,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t('adminProfileSecurityLockoutLabelInactity')
                              "
                              :disabled="!edit || !profile.UserLockout"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.UserLockoutInactivity"
                              type="number"
                              prepend-icon="mdi-clipboard-text-clock"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelDays") }}
                              </span></v-text-field
                            >
                          </validation-provider>
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>

                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">{{
                      $t("adminProfileSecurityPasswordExpTitle")
                    }}</v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="5" class="py-0">
                          <v-autocomplete
                            :label="
                              $t('adminProfileSecurityPasswordLabelComplexity')
                            "
                            :items="
                              $t('adminProfileSecurityPasswordComplexity')
                            "
                            :disabled="!edit"
                            v-model.number="profile.UserPasswordComplexity"
                            type="number"
                            prepend-icon="mdi-tune-vertical"
                          ></v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <v-slider
                            :rules="[securityPasswordSliderRules.length]"
                            :disabled="!edit"
                            v-model="profile.UserPasswordLenght"
                            min="1"
                            max="50"
                            color="primary"
                            thumb-label="always"
                            class="pt-8"
                          >
                            <template v-slot:prepend>
                              <validation-provider
                                v-slot="{ errors }"
                                :rules="{
                                  required: true,
                                  ...rule_int_pwd,
                                }"
                              >
                                <v-text-field
                                  :label="
                                    $t(
                                      'adminProfileSecurityPasswordLabelLength'
                                    )
                                  "
                                  :error-messages="errors"
                                  @keypress="handleKeyPress('int_pwd', $event)"
                                  @paste="handlePaste('int_pwd', $event)"
                                  v-model.number="profile.UserPasswordLenght"
                                  type="number"
                                  class="mt-n8"
                                  style="width: 60px"
                                ></v-text-field>
                              </validation-provider>
                            </template>
                            <template #message="{ message }">
                              {{ $t(message) }}
                            </template>
                          </v-slider>
                        </v-col>
                        <v-col cols="12" md="2" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t('adminProfileSecurityPasswordLabelUserToken')
                              "
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.UserTokenExpire"
                              type="number"
                              prepend-icon="mdi-clock"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelMinutes") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <v-switch
                            :label="
                              $t('adminProfileSecurityPasswordChangeSwitch')
                            "
                            :disabled="!edit"
                            v-model="profile.UserPasswordChange"
                            color="green"
                          ></v-switch>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.UserPasswordChange,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t(
                                  'adminProfileSecurityPasswordChangeLabelWarning'
                                )
                              "
                              :disabled="!edit || !profile.UserPasswordChange"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.UserPasswordChangeWarning"
                              type="number"
                              prepend-icon="mdi-alert"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelDays") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.UserPasswordChange,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t(
                                  'adminProfileSecurityPasswordChangeLabelForce'
                                )
                              "
                              :disabled="!edit || !profile.UserPasswordChange"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.UserPasswordChangeForce"
                              type="number"
                              prepend-icon="mdi-alert-octagon"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelDays") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <v-switch
                            :label="
                              $t('adminProfileSecurityPasswordHistorySwitch')
                            "
                            :disabled="!edit"
                            v-model="profile.UserPasswordHistory"
                            color="green"
                          ></v-switch>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.UserPasswordHistory,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t(
                                  'adminProfileSecurityPasswordHistoryLabelStore'
                                )
                              "
                              :disabled="!edit || !profile.UserPasswordHistory"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.UserPasswordHistoryStore"
                              type="number"
                              prepend-icon="mdi-numeric"
                            >
                            </v-text-field
                          ></validation-provider>
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>

                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">{{
                      $t("adminProfileSecurityExpTitleCaptcha")
                    }}</v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <v-switch
                            :label="$t('adminProfileSecurityCaptchaSwitch')"
                            :disabled="!edit"
                            v-model="profile.GoogleRecaptcha"
                            color="green"
                          ></v-switch>
                        </v-col>
                        <v-col cols="12" md="6" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.GoogleRecaptcha,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileSecurityCaptchaSiteKey')"
                              :disabled="!edit || !profile.GoogleRecaptcha"
                              :error-messages="errors"
                              @keypress="handleKeyPress('str', $event)"
                              @paste="handlePaste('str', $event)"
                              @keydown.enter.stop.prevent
                              v-model="profile.GoogleRecaptchaSiteKey"
                              maxlength="128"
                              prepend-icon="mdi-key"
                            ></v-text-field
                          ></validation-provider>
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-card-text>

              <v-card-text v-if="tab === 2">
                <v-expansion-panels v-model="sessionPanel" multiple>
                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">{{
                      $t("adminProfileSessionExpTitle")
                    }}</v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileSessionLabelTimeout')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.SessionTimeout"
                              type="number"
                              prepend-icon="mdi-clock"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelMinutes") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <v-switch
                            v-model="profile.SessionConcurrent"
                            :label="$t('adminProfileSessionLabelConcurrent')"
                            :disabled="!edit"
                            color="green"
                          ></v-switch>
                        </v-col>
                        <v-col cols="12" md="2" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.SessionConcurrent,
                              ...rule_int_tiny,
                            }"
                          >
                            <v-text-field
                              :label="
                                $t('adminProfileSessionLabelConcurrentAllowed')
                              "
                              :disabled="!edit || !profile.SessionConcurrent"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_tiny', $event)"
                              @paste="handlePaste('int_tiny', $event)"
                              v-model.number="profile.SessionConcurrentAllowed"
                              type="number"
                              prepend-icon="mdi-numeric"
                            >
                            </v-text-field>
                          </validation-provider>
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="12" md="2" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.SessionConcurrent,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileSessionLabelClean')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.SessionClean"
                              type="number"
                              prepend-icon="mdi-clock-minus"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelMinutes") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-card-text>

              <v-card-text v-if="tab === 3">
                <v-expansion-panels v-model="alertPanel" multiple>
                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">{{
                      $t("adminProfileAlertExpTitle")
                    }}</v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="6" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileAlertLabelKeepAliveWS')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('str', $event)"
                              @paste="handlePaste('str', $event)"
                              @keydown.enter.stop.prevent
                              v-model="profile.AlertKeepAliveWS"
                              maxlength="512"
                              prepend-icon="mdi-web"
                            ></v-text-field
                          ></validation-provider>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                              ...rule_int_tiny,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileAlertLabelRetry')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_tiny', $event)"
                              @paste="handlePaste('int_tiny', $event)"
                              v-model.number="profile.AlertRetry"
                              type="number"
                              prepend-icon="mdi-numeric"
                            ></v-text-field
                          ></validation-provider>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                              ...rule_int_tiny,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileAlertLabelInterval')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_tiny', $event)"
                              @paste="handlePaste('int_tiny', $event)"
                              v-model.number="profile.AlertInterval"
                              type="number"
                              prepend-icon="mdi-clock"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelSeconds") }}
                              </span>
                            </v-text-field></validation-provider
                          >
                        </v-col>
                        <v-col cols="12" md="6" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileAlertLabelSendWS')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('str', $event)"
                              @paste="handlePaste('str', $event)"
                              @keydown.enter.stop.prevent
                              v-model="profile.AlertSendWS"
                              maxlength="512"
                              prepend-icon="mdi-web"
                            ></v-text-field
                          ></validation-provider>
                        </v-col>
                        <v-col cols="12" md="6" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: true,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileAlertLabelSendTo')"
                              :disabled="!edit"
                              :error-messages="errors"
                              @keypress="handleKeyPress('str', $event)"
                              @paste="handlePaste('str', $event)"
                              @keydown.enter.stop.prevent
                              v-model="profile.AlertSendTo"
                              maxlength="4000"
                              prepend-icon="mdi-email"
                            ></v-text-field
                          ></validation-provider>
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-card-text>

              <v-card-text v-if="tab === 4">
                <v-expansion-panels v-model="logPanel" multiple>
                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">{{
                      $t("adminProfileLogExpTitle")
                    }}</v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="3" class="py-0">
                          <v-switch
                            :label="$t('adminProfileLogLabelClean')"
                            :disabled="!edit"
                            v-model="profile.LogClean"
                            color="green"
                          ></v-switch>
                        </v-col>
                        <v-col cols="12" md="2" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.LogClean,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileLogLabelEvent')"
                              :disabled="!edit || !profile.LogClean"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.LogCleanEvent"
                              prepend-icon="mdi-calendar-clock"
                              type="number"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelDays") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                        <v-col cols="12" md="2" class="py-0">
                          <validation-provider
                            v-slot="{ errors }"
                            :rules="{
                              required: profile.LogClean,
                              ...rule_int_small,
                            }"
                          >
                            <v-text-field
                              :label="$t('adminProfileLogLabelError')"
                              :disabled="!edit || !profile.LogClean"
                              :error-messages="errors"
                              @keypress="handleKeyPress('int_small', $event)"
                              @paste="handlePaste('int_small', $event)"
                              v-model.number="profile.LogCleanError"
                              prepend-icon="mdi-calendar-clock"
                              type="number"
                            >
                              <span slot="append" class="text-caption">
                                {{ $t("labelDays") }}
                              </span></v-text-field
                            ></validation-provider
                          >
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-card-text>

              <v-card-text v-if="tab === 5">
                <v-expansion-panels v-model="backendPanel" multiple>
                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4"
                      >{{ $t("adminProfileBackendExpTitle") }}
                      <v-spacer></v-spacer>
                      <v-toolbar flat dense class="d-flex justify-end">
                        <v-btn
                          @click.stop="backendReset()"
                          color="primary"
                          elevation="4"
                          dark
                        >
                          <v-icon left> mdi-delete-sweep</v-icon>
                          {{ $t("buttonReset") }}
                        </v-btn>
                      </v-toolbar></v-expansion-panel-header
                    >
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12" md="7" class="py-0">
                          <v-text-field
                            :label="$t('adminProfileBackendLabelUrl')"
                            @keypress="handleKeyPress('str', $event)"
                            @paste="handlePaste('str', $event)"
                            @keydown.enter.stop.prevent
                            v-model="backend.Url"
                            prepend-icon="mdi-web"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" md="2" class="py-0">
                          <v-text-field
                            v-model="backend.User"
                            :label="$t('adminProfileBackendLabelUser')"
                            @keypress="handleKeyPress('str', $event)"
                            @paste="handlePaste('str', $event)"
                            @keydown.enter.stop.prevent
                            prepend-icon="mdi-account"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" md="3" class="py-0">
                          <v-text-field
                            :label="$t('adminProfileBackendLabelPassword')"
                            @keypress="handleKeyPress('str', $event)"
                            @paste="handlePaste('str', $event)"
                            @keydown.enter.stop.prevent
                            v-model="backend.Password"
                            prepend-icon="mdi-lock"
                          ></v-text-field>
                        </v-col>
                      </v-row>
                      <div class="text-h5 py-4">
                        {{ $t("adminProfileBackendMethodTitle") }}
                      </div>
                      <v-row>
                        <v-col cols="12" md="7" class="py-0">
                          <v-text-field
                            :label="$t('adminProfileBackendLabelKey')"
                            @keypress="handleKeyPress('str', $event)"
                            @paste="handlePaste('str', $event)"
                            @keydown.enter.stop.prevent
                            v-model="backend.Key"
                            prepend-icon="mdi-key"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" md="5" class="py-0">
                          <v-text-field
                            :label="$t('adminProfileBackendLabelInitializationVector')"
                            @keypress="handleKeyPress('str', $event)"
                            @paste="handlePaste('str', $event)"
                            @keydown.enter.stop.prevent
                            v-model="backend.IV"
                            prepend-icon="mdi-vector-link"
                          ></v-text-field>
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="12" md="9" class="py-0">
                          <v-textarea
                            :label="
                              $t('adminProfileBackendLabelConnectionString')
                            "
                            @keypress="handleKeyPress('str', $event)"
                            @paste="handlePaste('str', $event)"
                            @keydown.enter.stop.prevent
                            v-model="backend.ConnectionString"
                            prepend-icon="mdi-link-lock"
                            rows="6"
                          ></v-textarea>
                        </v-col>
                        <v-col cols="12" md="3">
                          <v-row>
                            <v-col cols="12" class="d-flex justify-center py-2">
                              <v-btn
                                :disabled="!isBackendEncryptReady()"
                                :dark="isBackendEncryptReady()"
                                @click.stop="backendEncrypt()"
                                class="pr-4"
                                color="primary"
                                ><v-icon left> mdi-lock-outline </v-icon>
                                {{ $t("adminProfileBackendEncryptButton") }}
                              </v-btn>
                            </v-col>
                            <v-col cols="12" class="d-flex justify-center py-2">
                              <v-btn
                                :disabled="!isBackendDecryptReady()"
                                :dark="isBackendDecryptReady()"
                                @click.stop="backendDecrypt()"
                                class="pr-4"
                                color="primary"
                                ><v-icon left> mdi-lock-open-outline </v-icon>
                                {{ $t("adminProfileBackendDecryptButton") }}
                              </v-btn>
                            </v-col>
                          </v-row>
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-card-text>

              <v-card-text v-if="tab === 6">
                <v-expansion-panels v-model="companyPanel" multiple>
                  <v-expansion-panel>
                    <v-expansion-panel-header class="text-h4">
                      {{ $t("adminProfileCompanyExpTitle") }}
                      <v-spacer></v-spacer>
                      <v-toolbar flat dense class="d-flex justify-end">
                        <v-btn
                          color="primary"
                          elevation="4"
                          class="ma-2"
                          dark
                          @click.stop="viewCompany()"
                        >
                          <v-icon left> mdi-plus</v-icon> {{ $t("buttonNew") }}
                        </v-btn>
                      </v-toolbar>
                    </v-expansion-panel-header>
                    <v-expansion-panel-content>
                      <v-row>
                        <v-col cols="12">
                          <template v-for="company in companyList">
                            <v-row :key="company.Id" class="my-2">
                              <v-col cols="12" md="8">
                                <v-card>
                                  <v-row>
                                    <v-col
                                      cols="2"
                                      class="d-flex justify-center"
                                    >
                                      <v-switch
                                        :label="
                                          company.Active
                                            ? $t('booleanActive')
                                            : $t('booleanInactive')
                                        "
                                        v-model="company.Active"
                                        @change="updCompanyActive(company)"
                                        color="green"
                                      ></v-switch>
                                    </v-col>
                                    <v-col cols="7">
                                      <v-list-item>
                                        <v-list-item-content>
                                          <v-list-item-title class="text-h4"
                                            >{{ company.Code }} -
                                            {{
                                              company.Name
                                            }}</v-list-item-title
                                          >
                                          <v-list-item-subtitle
                                            class="text-caption mt-1"
                                          >
                                            {{
                                              $t(
                                                "adminProfileCompanyLastModified",
                                                {
                                                  date: parseDateTimeSAPToLocal(
                                                    company.ModifiedDate
                                                  ),
                                                  author: company.ModifiedBy,
                                                }
                                              )
                                            }}
                                          </v-list-item-subtitle>
                                        </v-list-item-content>
                                      </v-list-item>
                                    </v-col>
                                    <v-col
                                      cols="3"
                                      class="d-flex justify-center align-center"
                                    >
                                      <v-btn
                                        color="primary"
                                        icon
                                        @click.stop="viewCompany(company.Id)"
                                      >
                                        <v-icon small>mdi-pencil</v-icon>
                                      </v-btn>
                                      <v-btn
                                        color="primary"
                                        icon
                                        @click.stop="
                                          deleteCompanyConfirm(company)
                                        "
                                        class="mx-n2"
                                      >
                                        <v-icon small>mdi-delete</v-icon>
                                      </v-btn>
                                      <v-btn
                                        color="primary"
                                        icon
                                        @click.stop="viewLog(company.Id)"
                                      >
                                        <v-icon small>mdi-math-log</v-icon>
                                      </v-btn>
                                    </v-col>
                                  </v-row>
                                </v-card>
                              </v-col>
                            </v-row>
                          </template>
                        </v-col>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-card-text>
            </v-card>
          </v-form>
        </validation-observer>
      </v-col>
    </v-row>
    <DialogAdminProfileCompany
      :visible="dialogCompany"
      :id="dialogCompanyId"
      @close="closeCompany"
    />
    <DialogDelete
      :visible="dialogDelete"
      :dialog="dialogDeleteData"
      @response="deleteResponse"
    />
    <DialodAdminProfileCountry
      :visible="dialogCountry"
      :id="dialogCountryId"
      @close="closeCompany"
    />
    <DialogLog :visible="dialogLog" :id="dialogLogId" @close="closeLog" />
  </v-container>
</template>

<script>
import DialodAdminProfileCountry from '@/components/DialogAdminProfileCountry';
import DialogAdminProfileCompany from "@/components/DialogAdminProfileCompany";
import DialogDelete from "@/components/DialogDelete";
import DialogLog from "@/components/DialogLog";
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";
import viewMixin from "@/mixins/view.js";
import i18n from "@/plugins/i18n";
import common from "@/mixins/common";
import CryptoJS from "crypto-js";

export default {
  name: "AdminProfile",

  components: {
    DialodAdminProfileCountry,
    DialogAdminProfileCompany,
    DialogLog,
    DialogDelete,
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    edit: false,
    submitted: false,
    tab: 1,
    securityPanel: [0, 1, 2],
    securityPasswordSliderRules: {
      length: (v) => v >= 8 || `adminProfileSecurityPasswordSliderRuleLength`,
    },
    sessionPanel: [0],
    alertPanel: [0],
    logPanel: [0],
    backendPanel: [0],
    backendUrl: "",
    backendUser: "",
    backendPassword: "",
    backendPublicKey: "",
    backendConnectionString: "",
    backend: {
      Url: null,
      User: null,
      Password: null,
      Key: null,
      IV: null,
      ConnectionString: null,
    },
    company: {},
    companyPanel: [0],
    dialogCompany: false,
    dialogCompanyId: null,
    dialogCountry: false, //Idiaz >> 10/02/2023 >> Paises. ventana
    dialogCountryId: null, //Idiaz >> Id del pais
  }),

  computed: {
    ...mapState({
      companyList: (state) => state.company.list,
      profile: (state) => state.profile.profile,
      result: (state) => state.profile.result,
    }),
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      companyViewAll: "company/viewAll",
      companyUpdate: "company/update",
      companyDelete: "company/delete",
      profileView: "profile/view",
      profileUpdate: "profile/update",
      profileClean: "profile/clean",
    }),

    backendReset() {
      this.backend.Url = null;
      this.backend.User = null;
      this.backend.Password = null;
      this.backend.Key = null;
      this.backend.IV = null;
      this.backend.ConnectionString = null;
    },

    isBackendEncryptReady() {
      return (
        !common.isEmpty(this.backend.Url) &&
        !common.isEmpty(this.backend.User) &&
        !common.isEmpty(this.backend.Password)
      );
    },

    /**
     * Encrypts the backend information and sets the encrypted connection string.
     */
     backendEncrypt() {
      // Create an object to store the encrypted backend information
      let _cs = {
        Url: null,
        Usr: null,
        Pwd: null,
        Key: this.backend.Key,
        IV: this.backend.IV,
      };

      // Check if the backend key and IV are empty
      if (common.isEmpty(this.backend.Key) && common.isEmpty(this.backend.IV)) {
        // Encrypt an empty string to generate a new key and IV
        let _e = CryptoJS.AES.encrypt("", "", { mode: CryptoJS.mode.CBC });
        this.backend.Key = _e.key.toString();
        this.backend.IV = _e.iv.toString();
      }

      // Set the URL, key, and IV in the encrypted backend object
      _cs.Url = this.backend.Url;
      _cs.Key = this.backend.Key;
      _cs.IV = this.backend.IV;

      // Encrypt the backend user using the key and IV
      let _enc = CryptoJS.AES.encrypt(
        this.backend.User,
        CryptoJS.enc.Utf8.parse(_cs.Key),
        {
          iv: CryptoJS.enc.Utf8.parse(_cs.IV),
          mode: CryptoJS.mode.CBC,
        }
      );
      _cs.Usr = _enc.toString();

      // Encrypt the backend password using the key and IV
      _enc = CryptoJS.AES.encrypt(
        this.backend.Password,
        CryptoJS.enc.Utf8.parse(_cs.Key),
        {
          iv: CryptoJS.enc.Utf8.parse(_cs.IV),
          mode: CryptoJS.mode.CBC,
        }
      );
      _cs.Pwd = _enc.toString();

      // Convert the encrypted backend object to a JSON string
      _cs = JSON.stringify(_cs);

      // Convert the JSON string to a hexadecimal string
      let _hex = CryptoJS.enc.Utf8.parse(_cs);
      _cs = CryptoJS.enc.Hex.stringify(_hex);

      // Set the encrypted connection string in the backend object
      this.backend.ConnectionString = _cs;
    },

    isBackendDecryptReady() {
      return !common.isEmpty(this.backend.ConnectionString);
    },

    backendDecrypt() {
      let _wa = CryptoJS.enc.Hex.parse(this.backend.ConnectionString);
      let _cs = JSON.parse(_wa.toString(CryptoJS.enc.Utf8));

      let _dec = CryptoJS.AES.decrypt(
        _cs.Usr,
        CryptoJS.enc.Utf8.parse(_cs.Key),
        {
          iv: CryptoJS.enc.Utf8.parse(_cs.IV),
          mode: CryptoJS.mode.CBC,
        }
      );
      this.backend.User = _dec.toString(CryptoJS.enc.Utf8);

      _dec = CryptoJS.AES.decrypt(_cs.Pwd, CryptoJS.enc.Utf8.parse(_cs.Key), {
        iv: CryptoJS.enc.Utf8.parse(_cs.IV),
        mode: CryptoJS.mode.CBC,
      });
      this.backend.Password = _dec.toString(CryptoJS.enc.Utf8);

      this.backend.Url = _cs.Url;
      this.backend.Key = _cs.Key;
      this.backend.IV = _cs.IV;
    },

    async getCompanyViewAll() {
      const filter = {};
      await this.companyViewAll({ filter });
    },

    async updCompanyActive(company) {
      await this.companyUpdate({ company });
      this.$nextTick(() => {
        this.getCompanyViewAll();
      });
    },

    viewCompany(id) {
      this.dialogCompanyId = id;
      this.dialogCompany = true;
    },

    closeCompany() {
      this.getCompanyViewAll();
      this.$nextTick(() => {
        this.dialogCompanyId = null;
        this.dialogCompany = false;
      });
    },

    viewLog(id) {
      this.dialogLogId = id;
      this.dialogLog = true;
    },

    closeLog() {
      this.dialogLog = false;
      this.$nextTick(() => {
        this.dialogLogId = null;
      });
    },

    deleteCompanyConfirm(company) {
      this.company.Id = company.Id;
      this.dialogDeleteData = {
        title: i18n.tc("adminProfileCompanyTitle", 0),
        content: company.Code + " - " + company.Name,
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        const { company } = this;
        await this.companyDelete({ company });
        this.$nextTick(() => {
          this.company = {};
          this.getCompanyViewAll();
        });
      }

      this.$nextTick(() => {
        this.$forceUpdate();
        this.dialogDelete = false;
      });
    },

    handleEdit(e) {
      e.preventDefault();
      this.edit = true;
    },

    handleCancel(e) {
      e.preventDefault();
      this.profileView();
      this.edit = false;
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.alertClean();
      this.submitted = true;
      const { profile } = this;
      await this.profileUpdate({ profile });
      this.submitted = false;
      this.edit = !this.result;
      return true;
    },

    //Paises
    viewCountry(id) {
      this.dialogCompanyId = id;
      this.dialogCompany = true;
    },

    closeCountry() {
      this.getCompanyViewAll();
      this.$nextTick(() => {
        this.dialogCompanyId = null;
        this.dialogCompany = false;
      });
    },
  },

  created() {
    this.sessionMenuInit();
    this.profileView();
  },

  mounted() {
    this.getCompanyViewAll();
  },

  beforeDestroy() {
    this.profileClean();
  },
};
</script>

<style scoped>
</style>