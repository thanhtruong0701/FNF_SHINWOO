<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-row cols="12" class="tabs-class">
      <v-tabs
        dark
        :background-color="currentTheme"
        class="mb-2"
        height="35"
        show-arrows
        v-model="selectedIndex"
      >
        <v-tab>{{ $t("storage") }} </v-tab>
        <v-tab>{{ $t("location") }} </v-tab>
        <v-tab>{{ $t("mapping") }} </v-tab>
        <v-tab>{{ $t("wh") }} </v-tab>
      </v-tabs>
    </v-row>

    <!--Storage Tabs-->
    <v-row v-show="selectedIndex == 0">
      <v-col cols="12" sm="3">
        <v-card>
          <v-card-text
            class="pa-2"
            :disabled="isProcessing"
            :loading="isProcessing"
          >
            <v-row>
              <v-col cols="12">
                <v-select
                  :label="$t('company')"
                  v-model="companyStorage_pk"
                  :items="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>
            </v-row>

            <v-row justify="end" class="mr-1">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="searchStorage"
              />
            </v-row>
          </v-card-text>
          <v-card-text class="pa-2">
            <DxTreeList
              ref="lstStorage"
              :data-source="lstStorage"
              :expanded-row-keys="expandedRowKeys"
              :show-row-lines="true"
              :show-borders="true"
              :column-auto-width="true"
              key-expr="PK"
              parent-id-expr="PARENT_PK"
              :row-alternation-enabled="true"
              :allow-column-resizing="true"
              column-resizing-mode="widget"
              :height="windowHeight * 0.75"
              @row-click="onClickStorage"
            >
              <DxPaging :enabled="true" />

              <DxSelection mode="single" />
              <DxKeyboardNavigation :edit-on-key-press="true" />
              <DxColumn
                data-field="STORAGE_NAME"
                :caption="$t('storage_name')"
              />
            </DxTreeList>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" sm="9">
        <v-card :disabled="isProcessing" :loading="isProcessing">
          <v-card-text>
            <v-row justify="end" class="mr-1">
              <BaseButton
                icon_type="add_root"
                :btn_text="$t('add_root')"
                :disabled="isProcessing"
                @onclick="addRootStorageFunction"
              />

              <BaseButton
                icon_type="add_branch"
                :btn_text="$t('add_branch')"
                :disabled="isProcessing"
                @onclick="addStorageFunction"
              />

              <BaseButton
                icon_type="add_sub"
                :btn_text="$t('add_sub')"
                :disabled="isProcessing"
                @onclick="addStoragChildeFunction"
              />

              <BaseButton
                icon_type="save"
                :btn_text="$t('save')"
                :disabled="isProcessing"
                @onclick="saveStorageFunction"
              />

              <BaseButton
                icon_type="delete"
                :btn_text="$t('delete')"
                :disabled="isProcessing"
                @onclick="delStorageFunction"
              />
            </v-row>
            <v-row class="mr-1">
              <!-- <v-col cols="12" sm="6" md="4" lg="4">
                    <v-text-field v-model="storagePara.PK" clearable dense hide-details :label="$t('pk')"
                      :disabled="isProcessing"></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6" md="4" lg="4">
                    <v-text-field v-model="storagePara.PARENT_PK" clearable dense hide-details
                      :label="$t('parent_pk')" :disabled="isProcessing"></v-text-field>
                  </v-col> -->
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('company')"
                  v-model="storagePara.TCO_COMPANY_PK"
                  :items="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('biz_center')"
                  v-model="storagePara.TCO_BUSPLACE_PK"
                  :items="lstBizStorage"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="storagePara.SEQ"
                  clearable
                  dense
                  hide-details
                  :label="$t('seq')"
                  :disabled="isProcessing"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="storagePara.STRG_ID"
                  clearable
                  dense
                  hide-details
                  :label="$t('strg_id')"
                  :disabled="isProcessing"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="storagePara.STRG_NAME"
                  clearable
                  dense
                  hide-details
                  :label="$t('strg_name')"
                  :disabled="isProcessing"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('strg_type')"
                  v-model="storagePara.STORAGE_TYPE"
                  :items="lstTypeStorage"
                  item-text="CODEDESC"
                  item-value="CODEKEY"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                >
                </v-select>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <DatePicker
                  :defaultType="''"
                  :disabled="isProcessing"
                  :label="$t('st_date')"
                  :inputValue="storagePara.ST_DATE"
                  @returnValue="storagePara.ST_DATE = $event"
                >
                </DatePicker>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <DatePicker
                  :defaultType="''"
                  :disabled="isProcessing"
                  :label="$t('end_date')"
                  :inputValue="storagePara.END_DATE"
                  @returnValue="storagePara.END_DATE = $event"
                >
                </DatePicker>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-row>
                  <v-col cols="6">
                    <v-checkbox
                      dense
                      hide-details
                      class="mt-0"
                      true-value="Y"
                      false-value="N"
                      :label="$t('use_yn')"
                      v-model="storagePara.USE_YN"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6">
                    <v-checkbox
                      dense
                      hide-details
                      class="mt-0"
                      true-value="Y"
                      false-value="N"
                      :label="$t('leaf_yn')"
                      v-model="storagePara.LEAF_YN"
                    ></v-checkbox>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="12" sm="12" md="8" lg="8">
                <v-text-field
                  v-model="storagePara.DESCRIPTION"
                  clearable
                  dense
                  hide-details
                  :label="$t('description')"
                  :disabled="isProcessing"
                ></v-text-field>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-row justify="end" class="mr-1">
                  <BaseButton
                    icon_type="add_new"
                    :btn_text="$t('add_detail')"
                    :disabled="isProcessing"
                    @onclick="addStorageDetail"
                  />

                  <BaseButton
                    icon_type="delete"
                    :btn_text="$t('delete_detail')"
                    :disabled="isProcessing"
                    @onclick="delStorageDetail"
                  />
                </v-row>
              </v-col>
            </v-row>
          </v-card-text>

          <v-card-text>
            <DataGridView
              ref="grdStorage"
              :header="[
                {
                  dataField: 'SEQ',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'STRG_ID',
                  caption: this.$t('strg_id'),
                  allowEditing: false,
                },
                {
                  dataField: 'STRG_NAME',
                  caption: this.$t('strg_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'SQM',
                  caption: this.$t('sqm'),
                  allowEditing: true,
                },
                {
                  dataField: 'TEMPERATURE',
                  caption: this.$t('temperature'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_1',
                  caption: this.$t('att_1'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_2',
                  caption: this.$t('att_2'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_3',
                  caption: this.$t('att_3'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_4',
                  caption: this.$t('att_4'),
                  allowEditing: true,
                },
                {
                  dataField: 'DESCRIPTION',
                  caption: this.$t('description'),
                  allowEditing: true,
                },
                {
                  dataField: 'USE_YN',
                  caption: this.$t('use_yn'),
                  allowEditing: true,
                  cellTemplate: 'checkbox',
                },
                {
                  dataField: 'APPLY_FROM',
                  caption: this.$t('apply_from'),
                  allowEditing: true,
                  dataType: 'date',
                },
                {
                  dataField: 'APPLY_TO',
                  caption: this.$t('apply_to'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
              ]"
              sel_procedure="CW_SEL_CS10030_3"
              upd_procedure="CW_UPD_CS10030_3"
              :filter_paras="[storagePara.PK]"
              :max_height="windowHeight * 0.5"
              :update_paras="[
                'SEQ',
                'STRG_ID',
                'STRG_NAME',
                'SQM',
                'TEMPERATURE',
                'ATT_1',
                'ATT_2',
                'ATT_3',
                'ATT_4',
                'DESCRIPTION',
                'USE_YN',
                'APPLY_FROM',
                'APPLY_TO',
                'TLG_IN_STORAGE_PK',
                'TLG_IN_STORAGE_D_PK',
              ]"
              @is_process="isProcessing = $event"
              :default_value="{
                TLG_IN_STORAGE_PK: this.storagePara.PK,
                STRG_ID: this.storagePara.STRG_ID,
                STRG_NAME: this.storagePara.STRG_NAME,
              }"
            >
            </DataGridView>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!--Location Tabs-->
    <v-row v-show="selectedIndex == 1">
      <v-col cols="12">
        <v-card :disabled="isProcessing" :loading="isProcessing">
          <v-card-text class="pa-2">
            <v-row>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('company')"
                  v-model="companyLocation_pk"
                  :items="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('biz_center')"
                  v-model="bizLocation_pk"
                  :items="lstBizLocation"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="strLocation"
                  clearable
                  dense
                  hide-details
                  :label="$t('location')"
                  :disabled="isProcessing"
                  @keypress.enter="searchLocation"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('strg_type')"
                  v-model="typeLocation"
                  :items="lstTypeLocation"
                  item-text="CODEDESC"
                  item-value="CODEKEY"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-row>
                  <v-col cols="6">
                    <v-checkbox
                      dense
                      hide-details
                      class="mt-0"
                      true-value="Y"
                      false-value="N"
                      :label="$t('active_yn')"
                      v-model="activeLocation"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6"> </v-col>
                </v-row>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-row justify="end" class="mr-1">
                  <BaseButton
                    icon_type="search"
                    :btn_text="$t('search')"
                    :disabled="isProcessing"
                    @onclick="searchLocation"
                  />
                  <BaseButton
                    icon_type="add_new"
                    :btn_text="$t('add_new')"
                    :disabled="isProcessing"
                    @onclick="newLocation"
                  />
                  <BaseButton
                    icon_type="save"
                    :btn_text="$t('save')"
                    :disabled="isProcessing"
                    @onclick="saveLocation"
                  />
                  <BaseButton
                    icon_type="delete"
                    :btn_text="$t('delete')"
                    :disabled="isProcessing"
                    @onclick="delLocation"
                  />
                  <BaseButton
                    icon_type="excel"
                    :btn_text="$t('excel')"
                    :disabled="isProcessing"
                    @onclick="printLocation"
                  />
                </v-row>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-text>
            <DataGridView
              ref="grdLocation"
              :header="[
                {
                  dataField: 'SEQ',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'LOCATION_ID',
                  caption: this.$t('location_id'),
                  allowEditing: true,
                },
                {
                  dataField: 'LOCATION_NAME',
                  caption: this.$t('location_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'STORAGE_TYPE',
                  caption: this.$t('storage_type'),
                  allowEditing: true,
                  lookup: {
                    dataSource: this.lstTypeLocation,
                    displayExpr: 'CODEDESC',
                    valueExpr: 'CODEKEY',
                  },
                },
                {
                  dataField: 'SQM',
                  caption: this.$t('sqm'),
                  allowEditing: true,
                },
                {
                  dataField: 'TEMPERATURE',
                  caption: this.$t('temperature'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_1',
                  caption: this.$t('att_1'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_2',
                  caption: this.$t('att_2'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_3',
                  caption: this.$t('att_3'),
                  allowEditing: true,
                },
                {
                  dataField: 'ATT_4',
                  caption: this.$t('att_4'),
                  allowEditing: true,
                },

                {
                  dataField: 'USE_YN',
                  caption: this.$t('use_yn'),
                  allowEditing: true,
                  cellTemplate: 'checkbox',
                },
                {
                  dataField: 'APPLY_FROM',
                  caption: this.$t('apply_from'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
                {
                  dataField: 'APPLY_TO',
                  caption: this.$t('apply_to'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
                {
                  dataField: 'DESCRIPTION',
                  caption: this.$t('description'),
                  allowEditing: true,
                },
                {
                  dataField: 'TCO_COMPANY_PK',
                  caption: this.$t('tco_company'),
                  allowEditing: true,
                  lookup: {
                    dataSource: this.lstCompany,
                    displayExpr: 'TEXT',
                    valueExpr: 'PK',
                  },
                },
                {
                  dataField: 'TCO_BUSPLACE_PK',
                  caption: this.$t('tac_abpl'),
                  allowEditing: true,
                  lookup: {
                    dataSource: this.lstBizLocation,
                    displayExpr: 'TEXT',
                    valueExpr: 'PK',
                  },
                },
              ]"
              sel_procedure="CW_SEL_CS10030_TAB2_1"
              upd_procedure="CW_UPD_CS10030_TAB2_1"
              :filter_paras="[
                companyLocation_pk,
                bizLocation_pk,
                strLocation,
                activeLocation,
                typeLocation,
              ]"
              :max_height="windowHeight * 0.6"
              :update_paras="[
                'SEQ',
                'LOCATION_ID',
                'LOCATION_NAME',
                'STORAGE_TYPE',
                'SQM',
                'TEMPERATURE',
                'ATT_1',
                'ATT_2',
                'ATT_3',
                'ATT_4',
                'APPLY_FROM',
                'APPLY_TO',
                'USE_YN',
                'DESCRIPTION',
                'TLG_WMS_LOCATION_PK',
                'TCO_COMPANY_PK',
                'TCO_BUSPLACE_PK',
              ]"
              @is_process="isProcessing = $event"
              :default_value="{
                STORAGE_TYPE: typeLocation,
                TCO_COMPANY_PK: companyLocation_pk,
                TCO_BUSPLACE_PK: bizLocation_pk,
              }"
            />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!--Mapping Tabs-->
    <v-row v-show="selectedIndex == 2">
      <v-col cols="12">
        <v-card :disabled="isProcessing" :loading="isProcessing">
          <v-card-text class="pa-2">
            <v-row>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('company')"
                  v-model="companyMapping_pk"
                  :items="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('biz_center')"
                  v-model="bizMapping_pk"
                  :items="lstBizMapping"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="strMapping"
                  clearable
                  dense
                  hide-details
                  :label="$t('location')"
                  :disabled="isProcessing"
                  @keypress.enter="searchMapping"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('strg_type')"
                  v-model="typeMapping"
                  :items="lstTypeMapping"
                  item-text="CODEDESC"
                  item-value="CODEKEY"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="strStorageMapping"
                  clearable
                  dense
                  hide-details
                  :label="$t('storage')"
                  readonly
                  @click="showStorageDiaglog"
                ></v-text-field>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-row>
                  <v-col cols="3">
                    <v-checkbox
                      dense
                      hide-details
                      class="mt-0"
                      true-value="Y"
                      false-value="N"
                      :label="$t('use_yn')"
                      v-model="activeMapping"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="9">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        :disabled="isProcessing"
                        @onclick="searchMapping"
                      />
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('new')"
                        :disabled="isProcessing"
                        @onclick="newMapping"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="saveMapping"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="delMapping"
                      />
                      <BaseButton
                        icon_type="excel"
                        :btn_text="$t('excel')"
                        :disabled="isProcessing"
                        @onclick="printMapping"
                      />
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-text>
            <DataGridView
              ref="grdMapping"
              :header="[
                {
                  dataField: 'STORAGE_NAME',
                  caption: this.$t('storage_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'SEQ',
                  caption: this.$t('location_seq'),
                  allowEditing: false,
                },
                {
                  dataField: 'LOCATION_ID',
                  caption: this.$t('location_id'),
                  allowEditing: false,
                },
                {
                  dataField: 'LOCATION_NAME',
                  caption: this.$t('location_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'APPLY_FROM',
                  caption: this.$t('apply_from'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
                {
                  dataField: 'APPLY_TO',
                  caption: this.$t('apply_to'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
                {
                  dataField: 'USE_YN',
                  caption: this.$t('use_yn'),
                  allowEditing: true,
                  cellTemplate: 'checkbox',
                },
                {
                  dataField: 'DESCRIPTION',
                  caption: this.$t('description'),
                  allowEditing: true,
                },
              ]"
              sel_procedure="CW_SEL_CS10030_TAB3_1"
              upd_procedure="CW_UPD_CS10030_TAB3_1"
              :filter_paras="[
                companyMapping_pk,
                bizMapping_pk,
                strMapping,
                activeMapping,
                typeMapping,
              ]"
              :max_height="windowHeight * 0.6"
              :update_paras="[
                'STORAGE_NAME',
                'LOCATION_ID',
                'LOCATION_NAME',
                'APPLY_FROM',
                'APPLY_TO',
                'USE_YN',
                'DESCRIPTION',
                'TLG_LOCATION_MAPING_PK',
                'TLG_IN_STORAGE_PK',
                'TLG_WMS_LOCATION_PK',
              ]"
              @is_process="isProcessing = $event"
              :default_value="{
                STORAGE_NAME: this.strStorageMapping,
                TLG_IN_STORAGE_PK: this.storagePkMapping,
                USE_YN: 'Y',
                TLG_LOCATION_MAPING_PK: '',
              }"
            />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!--WH Tabs-->
    <v-row v-show="selectedIndex == 3">
      <v-col cols="12">
        <v-card :disabled="isProcessing" :loading="isProcessing">
          <v-card-text class="pa-2">
            <v-row>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('company')"
                  v-model="companyWH_pk"
                  :items="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-select
                  :label="$t('biz_center')"
                  v-model="bizWH_pk"
                  :items="lstBizWH"
                  item-text="TEXT"
                  item-value="PK"
                  persistent-hint
                  dense
                  hide-details
                  class="pr-2"
                ></v-select>
              </v-col>

              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="strConsignorWH"
                  clearable
                  dense
                  hide-details
                  :label="$t('consignor')"
                  :disabled="isProcessing"
                  @keypress.enter="searchWH"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="4">
                <v-text-field
                  v-model="strWH"
                  clearable
                  dense
                  hide-details
                  :label="$t('wh')"
                  :disabled="isProcessing"
                  @keypress.enter="searchWH"
                ></v-text-field>
              </v-col>

              <v-col cols="12" sm="6" md="8" lg="8">
                <v-row>
                  <!-- <v-col cols="3">
                    <v-checkbox dense hide-details class="mt-0"  true-value="Y" false-value="N"
                      :label="$t('active_yn')" v-model="activeMapping"></v-checkbox>
                  </v-col> -->
                  <v-col cols="12">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        :disabled="isProcessing"
                        @onclick="searchWH"
                      />
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('add_new')"
                        :disabled="isProcessing"
                        @onclick="newWH"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="saveWH"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="delWH"
                      />
                      <BaseButton
                        icon_type="excel"
                        :btn_text="$t('excel')"
                        :disabled="isProcessing"
                        @onclick="printWH"
                      />
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-text>
            <DataGridView
              ref="grdWH"
              :header="[
                {
                  dataField: 'SEQ',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'WH_ID',
                  caption: this.$t('wh_id'),
                  allowEditing: true,
                },
                {
                  dataField: 'WH_NAME',
                  caption: this.$t('wh_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'WH_TYPE',
                  caption: this.$t('wh_type'),
                  allowEditing: true,
                  lookup: {
                    dataSource: this.lstWHType,
                    displayExpr: 'CODEDESC',
                    valueExpr: 'CODEKEY',
                  },
                },
                {
                  dataField: 'CONSIGNOR',
                  caption: this.$t('consignor'),
                  allowEditing: false,
                  dataType: 'popup',
                },
                {
                  dataField: 'TCO_BUSPARTNER_PK',
                  caption: this.$t('tco_buspartner_pk'),
                  allowEditing: true,
                  visible: false,
                },

                {
                  dataField: 'BIZ_CENTER',
                  caption: this.$t('biz_center'),
                  allowEditing: true,
                  visible: false,
                },
                {
                  dataField: 'TCO_BUSPLACE_PK',
                  caption: this.$t('biz_center'),
                  allowEditing: true,
                  lookup: {
                    dataSource: this.lstBizWH,
                    displayExpr: 'TEXT',
                    valueExpr: 'PK',
                  },
                },
                {
                  dataField: 'ST_DATE',
                  caption: this.$t('st_date'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
                {
                  dataField: 'END_DATE',
                  caption: this.$t('end_date'),
                  allowEditing: true,
                  dataType: 'date',
                  format: curLang.DATE_FORMAT,
                },
                {
                  dataField: 'USE_YN',
                  caption: this.$t('use_yn'),
                  allowEditing: true,
                  cellTemplate: 'checkbox',
                },
                {
                  dataField: 'DESCRIPTION',
                  caption: this.$t('description'),
                  allowEditing: true,
                },
                {
                  dataField: 'TLG_IN_WAREHOUSE_PK',
                  caption: this.$t('tlg_in_warehouse_pk'),
                  allowEditing: true,
                  visible: false,
                },

                {
                  dataField: 'TCO_COMPANY_PK',
                  caption: this.$t('tco_company'),
                  allowEditing: true,
                  lookup: {
                    dataSource: this.lstCompany,
                    displayExpr: 'TEXT',
                    valueExpr: 'PK',
                  },
                },
              ]"
              sel_procedure="CW_SEL_CS10030_TAB4_1"
              upd_procedure="CW_UPD_CS10030_TAB4_1"
              :filter_paras="[companyWH_pk, bizWH_pk, strConsignorWH, strWH]"
              :max_height="windowHeight * 0.6"
              :update_paras="[
                'SEQ',
                'WH_ID',
                'WH_NAME',
                'WH_TYPE',
                'CONSIGNOR',
                'BIZ_CENTER',
                'ST_DATE',
                'END_DATE',
                'USE_YN',
                'DESCRIPTION',
                'TLG_IN_WAREHOUSE_PK',
                'TCO_BUSPARTNER_PK',
                'TCO_BUSPLACE_PK',
                'TCO_COMPANY_PK',
              ]"
              @is_process="isProcessing = $event"
              :default_value="{
                USE_YN: 'Y',
                TLG_IN_WAREHOUSE_PK: '',
                TCO_COMPANY_PK: this.companyWH_pk,
              }"
              @openpopup="consignorPopup"
            />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <StorageDialog
      ref="storageDialog"
      :companyPK="companyMapping_pk"
      @returnData="returnStorageDialog"
    ></StorageDialog>
    <AlertDialog ref="alertDialog" />
    <partner-dialog
      ref="refPartnerDialog"
      @callBackData="callPartnerDialog"
    ></partner-dialog>

    <Modal ref="storageModal" width="500px" @close="modalCellClick">
      <v-row slot="header">
        <v-col>
          <v-text-field
            v-model="strStorageSearch"
            clearable
            dense
            hide-details
            :label="$t('search')"
            :disabled="isProcessing"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row slot="body">
        <v-col>
          <DataGridView
            ref="grdStorageModal"
            :header="[
              {
                dataField: 'LOCATION_ID',
                caption: this.$t('location_id'),
                allowEditing: false,
              },
              {
                dataField: 'LOCATION_NAME',
                caption: this.$t('location_name'),
                allowEditing: false,
              },
              {
                dataField: 'STORAGE_TYPE',
                caption: this.$t('storage_type'),
                allowEditing: false,
              },
            ]"
            sel_procedure="CW_SEL_CS10030_TAB3_01_1"
            :max_height="windowHeight * 0.4"
            @is_process="isProcessing = $event"
            select_mode="MultipleHideBox"
            :filter_paras="[this.storagePkMapping, this.strStorageSearch]"
          />
        </v-col>
      </v-row>
    </Modal>
  </v-container>
</template>

<script>
import { DxTreeList, DxSelection, DxColumn } from "devextreme-vue/tree-list";
import DxTabs from "devextreme-vue/tabs";
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import Modal from "@/components/control/Modal";
import BaseButton from "@/components/control/BaseButton";
import StorageDialog from "@/components/dialog/StorageDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DxTreeList,
    DxSelection,
    DxColumn,
    DxTabs,
    DatePicker,
    DataGridView,
    Modal,
    StorageDialog,
    AlertDialog,
    PartnerDialog,
    BaseButton,
  },
  data: () => ({
    selectedIndex: 0,

    lstCompany: [],
    companyStorage_pk: null,
    lstStorage: [],
    lstBizStorage: [],
    lstTypeStorage: [],
    expandedRowKeys: [1],
    storagePara: {
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      PARENT_PK: "",
      SEQ: "",
      STRG_ID: "",
      STRG_NAME: "",
      STORAGE_TYPE: "",
      USE_YN: "",
      ST_DATE: "",
      END_DATE: "",
      LEAF_YN: "",
      DESCRIPTION: "",
    },

    companyLocation_pk: null,
    bizLocation_pk: null,
    strLocation: null,
    activeLocation: "Y",
    typeLocation: null,
    lstBizLocation: [],
    lstTypeLocation: [],

    companyMapping_pk: null,
    bizMapping_pk: null,
    strMapping: null,
    activeMapping: "Y",
    typeMapping: null,
    lstBizMapping: [],
    lstTypeMapping: [],
    storagePkMapping: null,
    strStorageMapping: null,

    strStorageSearch: null,
    modalStoragePK: null,

    companyWH_pk: null,
    bizWH_pk: null,
    strConsignorWH: null,
    strWH: null,
    lstBizWH: [],
    lstWHType: [],
  }),
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  created() {
    this.bodyInnit();
  },
  mounted() {},
  watch: {
    selectedIndex(value) {
      // console.log(value)
      switch (value) {
        case 0:
          this.loadStorageTab();

          break;
        case 1:
          this.loadLocationTab();
          break;
        case 2:
          this.loadMappingTab();
          break;
        case 3:
          this.loadWHTab();
          break;
      }

      // setTimeout(()=>{
      //     this.onSearchDaily()
      // },500)
    },
    "storagePara.TCO_COMPANY_PK"(val) {
      this.loadBizCenterStorage();
    },
    companyLocation_pk(val) {
      this.loadBizCenterLocation();
    },
    companyMapping_pk(val) {
      this.loadBizCenterMapping();
    },
    companyWH_pk(val) {
      this.loadBizCenterWH();
    },
  },
  methods: {
    async bodyInnit() {
      const promises = [
        (this.lstCompany = await this.getDataList("SYS_SEL_LIST_COMPANY", [
          this.user.PK,
        ])),
      ];

      await Promise.all(promises);
      if (this.lstCompany.length > 0) {
        this.companyStorage_pk = this.lstCompany[0].PK;
        this.storagePara.TCO_COMPANY_PK = this.lstCompany[0].PK;
        this.companyLocation_pk = this.lstCompany[0].PK;
        this.companyMapping_pk = this.lstCompany[0].PK;
        this.companyWH_pk = this.lstCompany[0].PK;
      }

      this.loadStorageTab();
    },

    /*** Storage Tab ***/
    loadStorageTab() {
      //this.loadBizCenterStorage();
      this.loadTypeStorage();
    },
    async searchStorage() {
      this.isProcessing = true;
      let param = [this.companyStorage_pk];
      const dso = {
        type: "grid",
        selpro: "CW_SEL_CS10030_1",
        para: param,
      };
      this.lstStorage = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadBizCenterStorage() {
      this.isProcessing = true;
      let param = [this.storagePara.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBizStorage = await this._dsoCall(dso, "select", false);
      if (this.lstBizStorage.length > 0) {
        this.storagePara.TCO_BUSPLACE_PK = this.lstBizStorage[0]["PK"];
      }

      this.isProcessing = false;
    },

    async loadTypeStorage() {
      this.isProcessing = true;
      let param = ["LGIN0220"];
      const dso = {
        type: "grid",
        selpro: "LG_GET_TCO_COMMCODE_01",
        para: param,
      };
      this.lstTypeStorage = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },
    onClickStorage(row) {
      if (row.isSelected) {
        this.onControlStorage(row.data.PK);
      } else {
      }
    },
    addRootStorageFunction() {
      this.storagePara.PK = "";
      this.storagePara.PARENT_PK = "";
      this.clearbeforeAddNew();
    },
    addStorageFunction() {
      this.storagePara.PK = "";
      //this.storagePara.PARENT_PK = "";
      this.clearbeforeAddNew();
    },
    addStoragChildeFunction() {
      this.storagePara.PARENT_PK = this.storagePara.PK;
      this.storagePara.PK = "";
      this.clearbeforeAddNew();
    },

    clearbeforeAddNew() {
      this.storagePara.SEQ = "";
      this.storagePara.STRG_ID = "";
      this.storagePara.STRG_NAME = "";
      this.storagePara.DESCRIPTION = "";
      this.$refs.grdStorage.loadData();
    },

    saveStorageFunction() {
      if (this.storagePara.PK != "") {
        this.storagePara._rowstatus = "UPDATE";
        this.onControlStorage(this.storagePara.PK, "update");
      } else {
        this.storagePara._rowstatus = "INSERT";
        this.onControlStorage(this.storagePara.PK, "update");
      }
    },

    delStorageFunction() {
      if (this.storagePara.PK != "") {
        this.storagePara._rowstatus = "DELETE";
        this.onControlStorage(this.storagePara.PK, "update");
      }
    },

    async onControlStorage(pk, type = "select") {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS10030_2",
        updpro: "CW_UPD_CS10030_2",
        para: [pk],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "PARENT_PK",
          "SEQ",
          "STRG_ID",
          "STRG_NAME",
          "STORAGE_TYPE",
          "USE_YN",
          "ST_DATE",
          "END_DATE",
          "LEAF_YN",
          "DESCRIPTION",
        ],
        data: this.storagePara,
      };
      //"update"
      let row = await this._dsoCall(dso, type, false);
      if (row) {
        // let oldPK =

        this.storagePara = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdStorage.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.storagePara.PK;
          this.$refs.grdStorage.setCellValue(
            "TLG_IN_STORAGE_PK",
            newPK,
            "",
            "TLG_IN_STORAGE_PK"
          );
          this.$refs.grdStorage.saveData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.$refs.grdStorage.Clear();
        }

        this.searchStorage();
      }
    },
    addStorageDetail() {
      this.$refs.grdStorage.addRow(-1);
    },
    delStorageDetail() {
      this.$refs.grdStorage.deleteRows();
    },

    /*** LOCATION TAB  ***/
    loadLocationTab() {
      this.loadTypeLocation();
      //this.searchLocation();
    },

    async loadTypeLocation() {
      this.isProcessing = true;
      let param = ["LGIN0220"];
      const dso = {
        type: "grid",
        selpro: "LG_GET_TCO_COMMCODE_01",
        para: param,
      };
      this.lstTypeLocation = await this._dsoCall(dso, "select", false);

      if (this.lstTypeLocation.length > 0) {
        this.typeLocation = this.lstTypeLocation[0]["CODEKEY"];
      }

      this.isProcessing = false;
    },

    async loadBizCenterLocation() {
      this.isProcessing = true;
      let param = [this.companyLocation_pk];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBizLocation = await this._dsoCall(dso, "select", false);
      if (this.lstBizLocation.length > 0) {
        this.bizLocation_pk = this.lstBizLocation[0]["PK"];
      }

      this.isProcessing = false;
    },

    searchLocation() {
      this.$refs.grdLocation.loadData();
    },
    newLocation() {
      this.$refs.grdLocation.addRow(-1); //TODO
    },

    delLocation() {
      this.$refs.grdLocation.deleteRows();
    },

    saveLocation() {
      this.$refs.grdLocation.saveData();
    },
    printLocation() {
      this.$refs.grdLocation.exportToExcelDefault();
    },

    /*** MAPPING TAB  ***/
    loadMappingTab() {
      this.loadTypeMapping();
    },
    async loadBizCenterMapping() {
      this.isProcessing = true;
      let param = [this.companyMapping_pk];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBizMapping = await this._dsoCall(dso, "select", false);

      if (this.lstBizMapping.length > 0) {
        this.bizMapping_pk = this.lstBizMapping[0]["PK"];
      }

      this.isProcessing = false;
    },
    async loadTypeMapping() {
      this.isProcessing = true;
      let param = ["LGIN0220"];
      const dso = {
        type: "grid",
        selpro: "LG_GET_TCO_COMMCODE_01",
        para: param,
      };
      this.lstTypeMapping = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    modalCellClick(e) {
      if (e) {
        this.$refs.grdStorageModal.getSelectRowsData().forEach((entry) => {
          this.$refs.grdMapping.addRowStruct({
            LOCATION_ID: entry.LOCATION_ID,
            LOCATION_NAME: entry.LOCATION_NAME,
            TLG_WMS_LOCATION_PK: entry.TLG_WMS_LOCATION_PK,
          });
        });
      }
      // this.modalStoragePK = e.data.TLG_WMS_LOCATION_PK
    },

    showStorageDiaglog() {
      this.$refs.storageDialog.dialogIsShow = true;
    },

    returnStorageDialog(data) {
      this.storagePkMapping = data.PK;
      this.strStorageMapping = data.STORAGE_NAME;
    },
    searchMapping() {
      this.$refs.grdMapping.loadData();
    },
    newMapping() {
      if (this.storagePkMapping > 0) {
        this.$refs.storageModal.show();
        this.$nextTick(() => {
          this.$refs.grdStorageModal.loadData();
        });
      } else {
        this.$refs.alertDialog.showAlert(
          "error",
          "Error",
          "PLEASE_INPUT_STORAGE"
        );
      }
    },
    saveMapping() {
      this.$refs.grdMapping.saveData();
    },

    delMapping() {
      this.$refs.grdMapping.deleteRows();
    },
    printMapping() {
      this.$refs.grdMapping.exportToExcelDefault();
    },

    loadWHTab() {
      this.loadWHType();
    },
    async loadWHType() {
      this.isProcessing = true;
      let param = ["LGIN0210"];
      const dso = {
        type: "grid",
        selpro: "LG_GET_TCO_COMMCODE_01",
        para: param,
      };
      this.lstWHType = await this._dsoCall(dso, "select", false);
      this.$refs.grdWH.reRender();

      this.isProcessing = false;
    },

    async loadBizCenterWH() {
      this.isProcessing = true;
      let param = [this.companyWH_pk];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBizWH = await this._dsoCall(dso, "select", false);

      if (this.lstBizWH.length > 0) {
        this.bizWH_pk = this.lstBizWH[0]["PK"];
      }

      this.isProcessing = false;
    },
    searchWH() {
      this.$refs.grdWH.loadData();
    },

    consignorPopup(e) {
      console.log(e);
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },
    callPartnerDialog(objData) {
      if (objData) {
        this.$refs.grdWH.setCellSelected(
          "CONSIGNOR",
          objData.PARTNER_ID + " * " + objData.PARTNER_NAME
        );
        this.$refs.grdWH.setCellSelected("TCO_BUSPARTNER_PK", objData.PK);
      }
    },

    newWH() {
      this.$refs.grdWH.addRow();
    },
    saveWH() {
      this.$refs.grdWH.saveData();
    },

    delWH() {
      this.$refs.grdWH.deleteRows();
    },
    printWH() {
      this.$refs.grdWH.exportToExcelDefault();
    },

    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure,
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },
  },
};
</script>

<style>
</style>
