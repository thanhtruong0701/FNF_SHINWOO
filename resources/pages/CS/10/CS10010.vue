<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pl-2">
      <v-col :md="cols_left" class="clsLeft pa-0">
        <v-row class="pt-3" no-gutters>
          <v-card>
             <v-row>
              <v-col cols="12" class="pl-5 pr-10">
                 <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz" />
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" class="pl-5 pr-10">
                <v-text-field
                  background-color="blue-grey lighten-5"
                  clearable
                  dense
                  hide-details
                  :label="$t('customer')"
                  v-model="txt_Customer"
                  @keypress.enter="On_Click('SEARCH')"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" class="pl-5 pr-10">
                <v-text-field
                  background-color="blue-grey lighten-5"
                  clearable
                  dense
                  hide-details
                  :label="$t('tax_code')"
                  v-model="txt_Tax_Code"
                  @keypress.enter="On_Click('SEARCH')"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="3" class="pl-5">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('partner_type')"
                  :items="cbo_Type"
                  v-model="sel_Type"
                  @change="On_Click('SEARCH')"
                ></v-select>
              </v-col>
              <v-col cols="4" class="pl-5">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('transaction')"
                  :items="cbo_Transaction"
                  v-model="sel_Transaction"
                  @change="On_Click('SEARCH')"
                ></v-select>
              </v-col>
              <v-col cols="2" class="pl-5">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('use_yn')"
                  @change="On_Click('SEARCH')"
                  :items="[
                    { CODE: 'Y', NAME: $t('yes') },
                    { CODE: 'N', NAME: $t('no') },
                  ]"
                  v-model="sel_Use_YN"
                ></v-select>
              </v-col>
              <v-col cols="3" class="pl-5 pr-10">
                <v-row class="mr-1">
                  <BaseButton
                    icon_type="search"
                    :btn_text="$t('search')"
                    :disabled="isProcessing"
                    @onclick="On_Click('SEARCH')"
                  />
                </v-row>
              </v-col>
            </v-row>
          </v-card>
        </v-row>
        <v-row no-gutters>
          <v-col cols="12" class="pt-2">
            <DxDataGrid
              ref="grid_master"
              :data-source="dxg_gridmaster"
              :height="limitHeight"
              @cell-click="On_Change_gridmaster"
              :allow-column-resizing="true"
              :cache-enabled="false"
              :column-auto-width="$vuetify.breakpoint.smAndDown"
              column-resizing-mode="widget"
              :hoverStateEnabled="true"
              :no-data-text="$t('no_data')"
              :selection="{ mode: 'single' }"
              :show-borders="true"
              :show-column-lines="true"
              :show-row-lines="true"
            >
              <DxColumn data-field="SEQ" :caption="$t('seq')" width="30" />
              <DxColumn
                data-field="PARTNER_ID"
                :caption="$t('partner_id')"
                width="80"
              />
              <DxColumn
                data-field="PARTNER_NAME"
                :caption="$t('partner_name')"
                width="200"
              />
              <DxColumn
                data-field="SHORT_NM"
                :caption="$t('short_nm')"
                width="80"
              />
              <DxColumn
                data-field="PARTNER_TYPE"
                :caption="$t('partner_type')"
                width="80"
              />
              <DxColumn
                data-field="CUST_GROUP"
                :caption="$t('partner_group')"
                width="80"
              />
              <DxColumn
                data-field="TAX_CODE"
                :caption="$t('tax_code')"
                width="80"
              />
              <DxColumn
                data-field="TCO_COMPANY_NM"
                :caption="$t('company product')"
                width="160"
              />
              <DxColumn
                data-field="DESCRIPTION"
                :caption="$t('remark')"
                width="200"
              />
              <DxEditing
                mode="cell"
                start-edit-action="Click"
                :allow-updating="false"
              />
              <DxPaging
                v-if="dxg_gridmaster.length < 20"
                :page-size="dxg_gridmaster.length"
              />
              <DxScrolling v-else mode="infinite" />
            </DxDataGrid>
          </v-col>
        </v-row>
      </v-col>
      <v-col :cols="cols_right" class="pl-5 pt-3">
        <v-row no-gutters>
          <v-col cols="12">
            <v-card>
              <v-row class="pt-3" no-gutters>
                <v-col cols="1" class="pa-1" align="left">
                  <v-btn
                    class="ma-1"
                    icon
                    tile
                    :color="currentTheme"
                    @click="onShowLeft"
                  >
                    <v-icon
                      >{{
                        this.isShowLeft == true
                          ? "mdi-arrow-left-bold-circle"
                          : "mdi-arrow-right-bold-circle"
                      }}
                    </v-icon>
                  </v-btn>
                </v-col>
                <v-col cols="3" class="pl-50">&nbsp; </v-col>
                <v-col cols="8" class="pl-5">
                  <v-row class="mr-1">
                    <BaseButton
                      icon_type="add_new"
                      :btn_text="$t('btn_add')"
                      :disabled="isProcessing"
                      @onclick="On_Click('NEW_CRT')"
                    />
                    <BaseButton
                      icon_type="save"
                      :btn_text="$t('save')"
                      :disabled="isProcessing"
                      @onclick="On_Click('SAVE_CRT')"
                    />
                    <BaseButton
                      icon_type="delete"
                      :btn_text="$t('delete')"
                      :disabled="isProcessing"
                      @onclick="On_Click('DELETE_CRT')"
                    />
                    <BaseButton
                      icon_type="print"
                      :btn_text="$t('print')"
                      :disabled="isProcessing"
                      @onclick="On_Click('PRINT_CRT')"
                    />
                  </v-row>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row no-gutters>
          <v-col cols="12">
            <v-card
              v-scroll.self="onScroll"
              class="overflow-y-auto"
              :max-height="scroll_height"
            >
              <v-row no-gutters>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-select
                    dense
                    hide-details
                    item-value="PK"
                    item-text="TEXT"
                    :label="$t('company')"
                    :items="cbo_Company"
                    v-model="U_DATA.TCO_COMPANY_PK"
                  ></v-select>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-select
                    :disabled="false"
                    dense
                    hide-details
                    item-value="CODE"
                    item-text="NAME"
                    :label="$t('cust_group')"
                    :items="cbo_cust_group"
                    v-model="U_DATA.CUST_GROUP"
                  ></v-select>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3 pr-10">
                  <v-select
                    dense
                    hide-details
                    item-value="CODE"
                    item-text="NAME"
                    :label="$t('partner_type')"
                    :items="cbo_Partner_Type"
                    v-model="U_DATA.PARTNER_TYPE"
                  ></v-select>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    background-color="amber lighten-4"
                    color="orange orange-darken-4"
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('partner_id')"
                    v-model="U_DATA.PARTNER_ID"
                  >
                  </v-text-field>
                </v-col>
                <v-col cols="8" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    background-color="amber lighten-4"
                    color="orange orange-darken-4"
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('partner_name')"
                    v-model="U_DATA.PARTNER_NAME"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('short_name')"
                    v-model="U_DATA.SHORT_NM"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('local_name')"
                    v-model="U_DATA.PARTNER_LNAME"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('foreign_name')"
                    v-model="U_DATA.PARTNER_FNAME"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('representative')"
                    v-model="U_DATA.REPRESENTATIVE"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('bussiness')"
                    v-model="U_DATA.BUSINESS"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('corporation_number')"
                    v-model="U_DATA.CORP_NUMBER"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('business_condition')"
                    v-model="U_DATA.BUSINESS_CONDITION"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('product')"
                    v-model="U_DATA.BUSINESS_ITEM"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('tax_classification')"
                    v-model="U_DATA.TAX_CLASSIFICATION"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('phone')"
                    v-model="U_DATA.PHONE_NO"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('fax')"
                    v-model="U_DATA.FAX_NO"
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('email')"
                    v-model="U_DATA.EMAIL_ADDRESS"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="6" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('address1')"
                    v-model="U_DATA.ADDR1"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('address2')"
                    v-model="U_DATA.ADDR2"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="12" class="pl-5 pt-3 pr-10">
                  <v-text-field
                    dense
                    :readonly="false"
                    hide-details
                    :label="$t('description')"
                    v-model="U_DATA.DESCRIPTION"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row no-gutters>
          <v-col cols="12" class="pt-3">
            <v-tabs
              dark
              background-color="#4DB6AC"
              class="mb-2"
              height="35"
              show-arrows
              color="deep-orange darken-4"
              v-model="selectIndex"
              @change="On_change_Tab"
            >
              <v-tab>{{ $t("general_info") }} </v-tab>
              <v-tab>{{ $t("customer") }} </v-tab>
              <v-tab>{{ $t("vender") }} </v-tab>
              <v-tab>{{ $t("charger") }} </v-tab>
              <v-tab>{{ $t("contact") }} </v-tab>
              <v-tab>{{ $t("biz_place") }} </v-tab>
              <v-tab>{{ $t("location") }} </v-tab>
              <v-tab>{{ $t("meno") }} </v-tab>
              <v-tab>{{ $t("work_classification") }} </v-tab>
              <v-tab>{{ $t("bank_account") }} </v-tab>
              <v-tab>{{ $t("biz_place_ei") }} </v-tab>
              <v-tab>{{ $t("attach_files") }} </v-tab>
              <v-tab>{{ $t("confirmation_info") }} </v-tab>
            </v-tabs>

            <v-row no-gutters v-show="selectIndex == 0">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="2" class="pl-5 pt-5">
                    <v-checkbox
                      v-model="U_DATA.ACTIVE_YN"
                      color="blue darken-3"
                      true-value="Y"
                      false-value="N"
                      :label="$t('active')"
                      class="my-0 py-0"
                    >
                    </v-checkbox>
                  </v-col>
                  <v-col cols="4" class="pl-3 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('tax_office')"
                      v-model="U_DATA.TAX_OFFICE"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="2" class="pl-5 pt-3">
                    <date-picker
                      :isClearable="true"
                      :isDisabled="false"
                      :label="$t('anniversary')"
                      :inputValue="U_DATA.ANNIVERSARY_DATE"
                      @returnValue="U_DATA.ANNIVERSARY_DATE = $event"
                    ></date-picker>
                  </v-col>
                  <v-col cols="2" class="pl-5 pt-3">
                    <date-picker
                      :isClearable="true"
                      :isDisabled="false"
                      :label="$t('valid_from')"
                      :inputValue="U_DATA.VALID_FROM"
                      @returnValue="U_DATA.VALID_FROM = $event"
                    ></date-picker>
                  </v-col>
                  <v-col cols="2" class="pl-5 pt-3 pr-5">
                    <date-picker
                      :isClearable="true"
                      :isDisabled="false"
                      :label="$t('valid_to')"
                      :inputValue="U_DATA.VALID_TO"
                      @returnValue="U_DATA.VALID_TO = $event"
                    ></date-picker>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('number_of_employee')"
                      v-model="U_DATA.NUMBER_EMPLOYEE"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('capital')"
                      v-model="U_DATA.COMPANY_CAPITAL"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('serial_no')"
                      v-model="U_DATA.SERIAL_NO"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3 pr-5">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('form_no')"
                      v-model="U_DATA.FORM_NO"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="4" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('company_size')"
                      :items="cbo_company_size"
                      v-model="U_DATA.COMPANY_SIZE"
                    ></v-select>
                  </v-col>
                  <v-col cols="4" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('nation')"
                      :items="cbo_nation"
                      v-model="U_DATA.NATION"
                    ></v-select>
                  </v-col>
                  <v-col cols="4" class="pl-5 pt-3 pr-5">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('transaction_currency')"
                      :items="cbo_trans_ccy"
                      v-model="U_DATA.TRANS_CURRENCY"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="4" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('industrial_zone')"
                      v-model="U_DATA.COMPANY_INDUSTY"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="4" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('company_product')"
                      v-model="U_DATA.COMPANY_PRODUCT"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="4" class="pl-5 pt-3 pr-5">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('represented_by')"
                      v-model="U_DATA.REPRESENTED_BY"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="2" class="pl-5 pt-3">
                    <BaseCheckbox
                      :label="$t('expire_date_yn')"
                      true-value="Y"
                      false-value="N"
                      v-model="U_DATA.EXPIRE_DATE_YN"
                    />
                  </v-col>
                  <v-col cols="2" class="pl-5 pt-3 pr-5"> </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 1">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="2" class="pl-5">
                    <v-checkbox
                      v-model="U_DATA.CUST_YN"
                      color="blue darken-3"
                      true-value="Y"
                      false-value="N"
                      :label="$t('customer')"
                      class="my-0 py-0"
                    >
                    </v-checkbox>
                  </v-col>
                  <v-col cols="2" class="pl-5">
                    <v-checkbox
                      v-model="U_DATA.CUST_ACTIVE_YN"
                      color="blue darken-3"
                      true-value="Y"
                      false-value="N"
                      :label="$t('active')"
                      class="my-0 py-0"
                    >
                    </v-checkbox>
                  </v-col>
                  <v-col cols="5" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('payment_form')"
                      :items="cbo_Cpay_form"
                      v-model="U_DATA.CUST_PAYMENT_FORM"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('invoice_terms')"
                      :items="cbo_invoice_term"
                      v-model="U_DATA.INVOICE_TERMS"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('invoice_schedule')"
                      :items="cbo_invoice_schedule"
                      v-model="U_DATA.INVOICE_SCHEDULE"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('invoice_grouping')"
                      :items="cbo_invoice_group"
                      v-model="U_DATA.INVOICE_GROUPING"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3 pr-5">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('delivery_terms')"
                      :items="cbo_delivery_term"
                      v-model="U_DATA.DELIVERY_TERMS"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('custtradetype')"
                      :items="cbo_cust_trade"
                      v-model="U_DATA.CUST_TRADE_TYPE"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('cust_payment_terms')"
                      :items="cbo_cust_pay_term"
                      v-model="U_DATA.CUST_PAYMENT_TEMRS"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3 pr-5">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('sale_presentative')"
                      v-model="U_DATA.SALE_PRESENTATIVE"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3 pr-5">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('sale_default_tax')"
                      :items="cbo_sale_dtax"
                      v-model="U_DATA.SALE_DEFAULT_TAX"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('credit_limit')"
                      v-model="U_DATA.CREDIT_LIMIT"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('credit_use')"
                      v-model="U_DATA.CREDIT_USED"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('bank_account')"
                      v-model="U_DATA.CUST_BANK_ACCOUNT"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3 pr-5">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('swift_no')"
                      v-model="U_DATA.CUS_SWIFT_NO"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="6" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="true"
                      hide-details
                      :label="$t('bill_to')"
                      v-model="U_DATA.BILL_TO_NAME"
                    >
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="On_Click('BILL_TO')"
                              >mdi-window-restore</v-icon
                            >
                          </template>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="
                                (U_DATA.BILL_TO_PK = ''),
                                  (U_DATA.BILL_TO_NAME = '')
                              "
                              >mdi-eraser</v-icon
                            >
                          </template>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                  <v-col cols="6" class="pl-5 pt-3 pr-5">
                    <v-text-field
                      dense
                      :readonly="true"
                      hide-details
                      :label="$t('deli_to')"
                      v-model="U_DATA.DELI_TO_NAME"
                    >
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="On_Click('DELI_TO')"
                              >mdi-window-restore</v-icon
                            >
                          </template>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="
                                (U_DATA.DELI_TO_PK = ''),
                                  (U_DATA.DELI_TO_NAME = '')
                              "
                              >mdi-eraser</v-icon
                            >
                          </template>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 2">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="2" class="pl-5">
                    <v-checkbox
                      v-model="U_DATA.VEN_YN"
                      color="blue darken-3"
                      true-value="Y"
                      false-value="N"
                      :label="$t('vendor')"
                      class="my-0 py-0"
                    >
                    </v-checkbox>
                  </v-col>
                  <v-col cols="2" class="pl-5">
                    <v-checkbox
                      v-model="U_DATA.VEN_ACTIVE_YN"
                      color="blue darken-3"
                      true-value="Y"
                      false-value="N"
                      :label="$t('active')"
                      class="my-0 py-0"
                    >
                    </v-checkbox>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('payment_form')"
                      :items="cbo_Vpay_form"
                      v-model="U_DATA.VEN_PAYMENT_FORM"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('payment_terms')"
                      :items="cbo_ven_pay_form"
                      v-model="U_DATA.VEN_PAYMENT_TERMS"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('trade_type')"
                      :items="cbo_ven_trade"
                      v-model="U_DATA.VEN_TRADE_TYPE"
                    ></v-select>
                  </v-col>
                  <v-col cols="3" class="pl-5 pt-3">
                    <v-select
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('default_tax')"
                      :items="cbo_ven_dtax"
                      v-model="U_DATA.PUR_DEFAULT_TAX"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="6" class="pl-5 pt-3">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('bank_account')"
                      v-model="U_DATA.VEN_BANK_ACCOUNT"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="pl-5 pt-3 pr-5">
                    <v-text-field
                      dense
                      :readonly="false"
                      hide-details
                      :label="$t('swift_no')"
                      v-model="U_DATA.VEN_SWIFT_NO"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 3">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="py-0">
                    <v-row class="mr-1">
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('btn_add')"
                        :disabled="isProcessing"
                        @onclick="On_Click('CHARGER')"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="On_Click('CHARGER_SAVE')"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="On_Click('CHARGER_DELETE')"
                      />
                    </v-row>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="12" class="pt-1">
                    <DxDataGrid
                      ref="grid_Charger"
                      :data-source="dxg_Charger"
                      :height="limitHeight2"
                      @cell-click="OnClick_Charger"
                      @row-updated="rowUpdated_Charger"
                      @cellDblClick="OnDBClick_Charger"
                      dateSerializationFormat="yyyyMMdd"
                      :allow-column-resizing="true"
                      :cache-enabled="false"
                      :column-auto-width="$vuetify.breakpoint.smAndDown"
                      column-resizing-mode="widget"
                      :hoverStateEnabled="true"
                      :no-data-text="$t('no_data')"
                      :selection="{ mode: 'single' }"
                      :show-borders="true"
                      :show-column-lines="true"
                      :show-row-lines="true"
                    >
                      <DxColumn
                        data-field="EMP_ID"
                        :caption="$t('emp_id')"
                        :allow-editing="false"
                      ></DxColumn>
                      <DxColumn
                        data-field="FULL_NAME"
                        :caption="$t('full_name')"
                        :allow-editing="false"
                      ></DxColumn>
                      <DxColumn
                        data-field="ORG_NM"
                        :caption="$t('org_nm')"
                        :allow-editing="false"
                      ></DxColumn>
                      <DxColumn
                        data-field="DESCRIPTION"
                        :caption="$t('description')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="USE_YN"
                        :caption="$t('use_yn')"
                        :allow-editing="true"
                        edit-cell-template="sysadmin-yn-template"
                        :showEditorAlways="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="VALID_FROM"
                        :caption="$t('valid_from')"
                        :allow-editing="true"
                        data-type="date"
                        css-class="cell-align-center"
                        :format="curLang.DATE_FORMAT"
                      ></DxColumn>
                      <DxColumn
                        data-field="VALID_TO"
                        :caption="$t('valid_to')"
                        :allow-editing="true"
                        data-type="date"
                        css-class="cell-align-center"
                        :format="curLang.DATE_FORMAT"
                      ></DxColumn>

                      <DxEditing
                        mode="cell"
                        start-edit-action="dblClick"
                        :allow-updating="true"
                      />
                      <DxKeyboardNavigation :edit-on-key-press="true" />
                      <DxPaging
                        v-if="dxg_Charger.length < 500"
                        :page-size="dxg_Charger.length"
                      />
                      <DxScrolling v-else mode="infinite" />
                      <template #sysadmin-yn-template="{ data }">
                        <input
                          class="mx-2"
                          type="checkbox"
                          :checked="data.value === 'Y' ? true : false"
                          @change="
                            valueChanged(
                              $event.target.checked,
                              data.column.dataField,
                              data.data.PK,
                              'CHARGER'
                            )
                          "
                        />
                      </template>
                    </DxDataGrid>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 4">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="py-0">
                    <v-row class="mr-1">
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('btn_add')"
                        :disabled="isProcessing"
                        @onclick="On_Click('CONTACT')"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="On_Click('CONTACT_SAVE')"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="On_Click('CONTACT_DELETE')"
                      />
                    </v-row>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="12" class="pt-1">
                    <DxDataGrid
                      ref="grid_Contact"
                      :data-source="dxg_Contact"
                      :height="limitHeight3"
                      @cell-click="OnClick_Contact"
                      @row-updated="rowUpdated_Contact"
                      dateSerializationFormat="yyyyMMdd"
                      :allow-column-resizing="true"
                      :cache-enabled="false"
                      :column-auto-width="$vuetify.breakpoint.smAndDown"
                      column-resizing-mode="widget"
                      :hoverStateEnabled="true"
                      :no-data-text="$t('no_data')"
                      :selection="{ mode: 'single' }"
                      :show-borders="true"
                      :show-column-lines="true"
                      :show-row-lines="true"
                    >
                      <DxColumn
                        data-field="CHARGER_NM"
                        :caption="$t('charger_nm')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="CHARGER_POS"
                        :caption="$t('charger_pos')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="PHONE_NO"
                        :caption="$t('phone_no')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="MOBILE_NO"
                        :caption="$t('mobile_no')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="FAX_NO"
                        :caption="$t('fax_no')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="EMAIL"
                        :caption="$t('email')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="GROUP_TYPE"
                        :caption="$t('group_type')"
                        :allow-editing="true"
                        dataType="string"
                      >
                        <DxLookup
                          display-expr="NAME"
                          value-expr="CODE"
                          :data-source="cboGroupType"
                        />
                      </DxColumn>
                      <DxColumn
                        data-field="URGENT_CONTACT"
                        :caption="$t('urgent_contact')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="ADDR"
                        :caption="$t('addr')"
                        :allow-editing="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="USE_YN"
                        :caption="$t('use_yn')"
                        :allow-editing="true"
                        edit-cell-template="sysadmin-yn-template"
                        :showEditorAlways="true"
                      ></DxColumn>
                      <DxColumn
                        data-field="VALID_FROM"
                        :caption="$t('valid_from')"
                        :allow-editing="true"
                        data-type="date"
                        css-class="cell-align-center"
                        :format="curLang.DATE_FORMAT"
                      ></DxColumn>
                      <DxColumn
                        data-field="VALID_TO"
                        :caption="$t('valid_to')"
                        :allow-editing="true"
                        data-type="date"
                        css-class="cell-align-center"
                        :format="curLang.DATE_FORMAT"
                      ></DxColumn>
                      <DxColumn
                        data-field="DESCRIPTION"
                        :caption="$t('description')"
                        :allow-editing="true"
                      ></DxColumn>

                      <DxEditing
                        mode="cell"
                        start-edit-action="dblClick"
                        :allow-updating="true"
                      />
                      <DxKeyboardNavigation :edit-on-key-press="true" />
                      <DxPaging
                        v-if="dxg_Contact.length < 500"
                        :page-size="dxg_Contact.length"
                      />
                      <DxScrolling v-else mode="infinite" />
                      <template #sysadmin-yn-template="{ data }">
                        <input
                          class="mx-2"
                          type="checkbox"
                          :checked="data.value === 'Y' ? true : false"
                          @change="
                            valueChanged(
                              $event.target.checked,
                              data.column.dataField,
                              data.data.PK,
                              'CONTACT'
                            )
                          "
                        />
                      </template>
                    </DxDataGrid>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 5">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="pl-5 pt-3 pr-5">
                    <v-row dense>
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('btn_add')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_ADD')"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_SAVE')"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_DELETE')"
                      />
                      <BaseButton
                        icon_type="undelete"
                        :btn_text="$t('undelete')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_UNDELETE')"
                      />
                    </v-row>
                    <v-row dense>
                      <v-col md="9">
                        <DataGridView
                          ref="gridViewTab05BizPlace"
                          :header="headerGridVewTab05BizPlace"
                          :max_height="limitHeight3"
                          sel_procedure="CW_SEL_CS10010_BIZ_CONSIGNOR"
                          upd_procedure="CW_UPD_CS10010_BIZ_CONSIGNOR"
                          :filter_paras="[this.U_DATA.PK]"
                          :update_paras="[
                            'PK',
                            'TCO_BUSPLACE_PK',
                            'TCO_BUSPARTNER_PK',
                            'LOC_NM',
                          ]"
                        >
                        </DataGridView>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 6">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="pl-5 pt-3 pr-5">
                    location no data
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 7">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="pl-5 pt-3 pr-5">
                    <v-textarea
                      v-model="U_DATA.MEMO"
                      :label="$t('memo')"
                      rows="5"
                      clearable
                      dense
                      hide-details
                    />
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 8">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="pl-5 pt-3 pr-5"> work no data </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 9">
              <v-col cols="12" class="py-0">
                <v-row class="mr-1">
                  <BaseButton
                    icon_type="add_new"
                    :btn_text="$t('btn_add')"
                    :disabled="isProcessing"
                    @onclick="On_Click('BANK_ACC_NEW')"
                  />
                  <BaseButton
                    icon_type="save"
                    :btn_text="$t('save')"
                    :disabled="isProcessing"
                    @onclick="On_Click('BANK_ACC_SAVE')"
                  />
                  <BaseButton
                    icon_type="delete"
                    :btn_text="$t('delete')"
                    :disabled="isProcessing"
                    @onclick="On_Click('BANK_ACC_DEL')"
                  />
                </v-row>
              </v-col>
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdBankAcc"
                  sel_procedure="CW_SEL_CS10010_BANK_ACC"
                  upd_procedure="CW_UPD_CS10010_BANK_ACC"
                  select_mode="MultipleHideBox"
                  :auto_load="false"
                  :max_height="limitHeight3"
                  :filter_paras="[this.U_DATA.PK]"
                  :update_paras="[
                    'PK',
                    'TCO_BUSPARTNER_PK',
                    'TAC_BFBENEFICIARY_PK',
                    'CCY',
                    'BEDEFI_BANK_NM',
                    'ACCOUNT_NO',
                    'BEDEFI_NM',
                    'REMARK',
                  ]"
                  :header="[
                    {
                      dataField: 'CCY',
                      caption: this.$t('currency'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'BEDEFI_BANK_NM',
                      caption: this.$t('bank_name'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'ACCOUNT_NO',
                      caption: this.$t('account_no'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'BEDEFI_NM',
                      caption: this.$t('account_name'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'REMARK',
                      caption: this.$t('remark'),
                      allowEditing: true,
                    },
                  ]"
                />
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 10">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col cols="12" class="pl-10">
                    <v-row class="mr-1">
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('btn_add')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_EI')"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_EI_SAVE')"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="On_Click('BIZ_PLACE_EI_DELETE')"
                      />
                    </v-row>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="12" class="pt-1">
                    <DxDataGrid
                      ref="grid_Biz_Place_EI"
                      :data-source="dxg_BizPlace_EI"
                      :height="limitHeight3"
                      @cell-click="OnClick_BizPlace_EI"
                      @cellDblClick="OnDBClick_BizPlace_EI"
                      @row-updated="rowUpdated_Contact"
                      dateSerializationFormat="yyyyMMdd"
                      :allow-column-resizing="true"
                      :cache-enabled="false"
                      :column-auto-width="$vuetify.breakpoint.smAndDown"
                      column-resizing-mode="widget"
                      :hoverStateEnabled="true"
                      :no-data-text="$t('no_data')"
                      :selection="{ mode: 'single' }"
                      :show-borders="true"
                      :show-column-lines="true"
                      :show-row-lines="true"
                    >
                      <DxColumn
                        data-field="LOC_ID"
                        :caption="$t('loc_id')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="LOC_NM"
                        :caption="$t('loc_nm')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="LOC_LNM"
                        :caption="$t('loc_lnm')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="LOC_FNM"
                        :caption="$t('loc_fnm')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="NATION"
                        :caption="$t('nation')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="REG_NO"
                        :caption="$t('reg_no')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TAX_CD"
                        :caption="$t('tax_cd')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TAX_OFFICE"
                        :caption="$t('tax_office')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TCO_BUSPARTNER_ITF_YN"
                        :caption="$t('tco_buspartner_itf_yn')"
                        :allow-editing="false"
                        edit-cell-template="sysadmin-yn-template"
                        css-class="cell-align-center"
                        :showEditorAlways="true"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="INTERFACE_DT"
                        :caption="$t('interface_dt')"
                        :allow-editing="false"
                        data-type="date"
                        css-class="cell-align-center"
                        :format="curLang.DATE_FORMAT"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="INTERFACE_BY"
                        :caption="$t('interface_by')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TAX_CODE_TO_USERID"
                        :caption="$t('tax_code_to_userid')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="PASSWORDSEND"
                        :caption="$t('passwordsend')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="PASSWORD"
                        :caption="$t('password')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="PK"
                        :caption="$t('pk')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TCO_COMPANY_PK"
                        :caption="$t('tco_company_pk')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TCO_BUSPLACE_PK"
                        :caption="$t('tco_busplace_pk')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TEI_COMPANY_PK"
                        :caption="$t('tei_company_pk')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TCO_BUSPARTNER_PK"
                        :caption="$t('tco_buspartner_pk')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>
                      <DxColumn
                        data-field="TEI_CUSTOMER_PK"
                        :caption="$t('tei_customer_pk')"
                        :allow-editing="false"
                        width="120"
                      ></DxColumn>

                      <DxEditing
                        mode="cell"
                        start-edit-action="dblClick"
                        :allow-updating="true"
                      />
                      <DxKeyboardNavigation :edit-on-key-press="true" />
                      <DxPaging
                        v-if="dxg_Contact.length < 500"
                        :page-size="dxg_Contact.length"
                      />
                      <DxScrolling v-else mode="infinite" />
                      <template #sysadmin-yn-template="{ data }">
                        <input
                          class="mx-2"
                          type="checkbox"
                          :checked="data.value === 'Y' ? true : false"
                          @change="
                            valueChanged(
                              $event.target.checked,
                              data.column.dataField,
                              data.data.PK,
                              'CONTACT'
                            )
                          "
                        />
                      </template>
                    </DxDataGrid>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 11">
              <v-col cols="12">
                <v-row no-gutters>
                  <v-col sm="4" md="4" cols="12">
                    <v-file-input
                      prepend-icon="mdi-paperclip"
                      :accept="''"
                      :label="$t('attach_file')"
                      @change="selectedFile"
                      v-model="txtFile"
                    ></v-file-input>
                  </v-col>
                  <v-col sm="4" md="4" cols="12" class="pt-5">
                    <v-row class="mr-1">
                      <BaseButton
                        icon_type="move_up"
                        :btn_text="$t('upload')"
                        :disabled="isProcessing"
                        @onclick="onCallUploadFile"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        :disabled="isProcessing"
                        @onclick="confirmSave"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="isProcessing"
                        @onclick="onDeleteDialog"
                      />
                    </v-row>
                  </v-col>
                </v-row>

                <v-col cols="12" class="pt-0">
                  <div>
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdAttachFiles"
                      sel_procedure="CW_SEL_CS10010_ATTACH_FILE01_1"
                      upd_procedure="CW_UPD_CS10010_ATTACH_FILE01_1"
                      select_mode="MultipleHideBox"
                      :auto_load="false"
                      :max_height="limitHeight3"
                      @cellDblClick="onCellDbClickAtt"
                      :filter_paras="['', this.U_DATA.PK]"
                      :update_paras="['PK', 'REMARK']"
                      :header="[
                        {
                          dataField: 'FILE_NAME',
                          caption: this.$t('file_name'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'FILE_TYPE',
                          caption: this.$t('file_type'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'FILE_SIZE',
                          caption: this.$t('file_size'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'REMARK',
                          caption: this.$t('description'),
                          allowEditing: true,
                        },
                      ]"
                    />
                  </div>
                </v-col>
              </v-col>
            </v-row>
            <v-row no-gutters v-show="selectIndex == 12">
              <v-col cols="12" class="py-0">
                <v-row class="mr-1">
                  <BaseButton
                    icon_type="add_new"
                    :btn_text="$t('btn_add')"
                    :disabled="isProcessing"
                    @onclick="On_Click('CONFIRM_NEW')"
                  />
                  <BaseButton
                    icon_type="save"
                    :btn_text="$t('save')"
                    :disabled="isProcessing"
                    @onclick="On_Click('CONFIRM_SAVE')"
                  />
                  <BaseButton
                    icon_type="delete"
                    :btn_text="$t('delete')"
                    :disabled="isProcessing"
                    @onclick="On_Click('CONFIRM_DELETE')"
                  />
                </v-row>
              </v-col>
              <v-col cols="12" class="pt-0">
                <div>
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdConfirmInfor"
                    sel_procedure="CW_SEL_CS10010_CONFIRM_1"
                    upd_procedure="CW_UPD_CS10010_CONFIRM_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight3"
                    @cellDblClick="onCellDbClickConf"
                    :filter_paras="[this.U_DATA.PK]"
                    :update_paras="[
                      'PK',
                      'TCO_BUSPARTNER_PK',
                      'CONFIRM_NAME',
                      'POSITION',
                      'PHONE_NUMBER',
                      'EMAIL',
                      'USE_YN',
                      'APPLY_FROM',
                      'APPLY_TO',
                      'PRIORITY',
                      'REMARK',
                    ]"
                    :header="[
                      {
                        dataField: 'SEQ',
                        caption: this.$t('seq'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'CONFIRM_NAME',
                        caption: this.$t('name'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'POSITION',
                        caption: this.$t('position'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'PHONE_NUMBER',
                        caption: this.$t('phone_number'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'EMAIL',
                        caption: this.$t('email'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'FILE_PATH2',
                        caption: this.$t('signature'),
                        allowEditing: false,
                        dataType: 'image',
                      },
                      {
                        dataField: 'USE_YN',
                        caption: this.$t('use_yn'),
                        allowEditing: true,
                        dataType: 'checkbox',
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
                      },
                      {
                        dataField: 'PRIORITY',
                        caption: this.$t('priority'),
                        allowEditing: true,
                        formatFloat: '0',
                      },
                    ]"
                  />
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog
      ref="dlg_pop"
      :companyPK="Number(sel_Company)"
      :header="dynamicHeader"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :autoSearch="autoSearch"
      @returnData="CallBack_DLG"
    ></dynamic-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <employee-dialog
      ref="employeeDialog"
      @closeEmployeeDialog="false"
      @callBackData="CallBack_EMP"
      :multiSelectMode="true"
    ></employee-dialog>
    <employee-dialog
      ref="employeePartnerDialog"
      @closeEmployeeDialog="false"
      @callBackData="CallBack_PARTNEREMP"
      :multiSelectMode="false"
    ></employee-dialog>
    <confirm-dialog
      ref="confirm_dialog"
      @onConfirm="On_Click_action"
    ></confirm-dialog>
    <biz-place-ei-dialog
      ref="bizPlaceEiDialog"
      @returnBizPlaceEiInfo="handleReturnedBizPlaceEi"
    />
    <beneficiary-dialog
      ref="refBeneficiaryDialog"
      @returnData="handleReturnedBankAcc"
    />
    <confirm-img-dialog
      ref="refConfirmImgDialog"
      @returnData="handleReturnedBankAcc"
    />
  </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= -->

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker";
import DateControl from "@/components/control/DateControl";
import NumberControl from "@/components/control/NumberControl.vue";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import BizPlaceEiDialog from "@/components/dialog/BizPlaceEiDialog";
import BeneficiaryDialog from "@/components/dialog/BeneficiaryDialog";
import ConfirmImgDialog from "@/pages/CS/10/CS10010_CONFIRM_IMG";
import DataGridView from "@/components/control/DataGridView";
import saveAs from "file-saver";

/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    PartnerDialog,
    ConfirmDialog,
    AlertDialog,
    DatePicker,
    DateControl,
    NumberControl,
    DynamicDialog,
    AccountDialog,
    EmployeeDialog,
    BizPlaceEiDialog,
    BeneficiaryDialog,
    ConfirmImgDialog,
    DataGridView,
    saveAs,
  },
  /*############### data ##########################*/
  data: () => ({
    txtBusplacePK: "",
    txtBuspartnerPK: "",
    headerGridVewTab05BizPlace: [],
    lstBiz: [],
    bizList: [],
    selectedBiz: null,
    cbo_Company: [],
    sel_Company: "0",
    scrollInvoked: 0,
    U_PARAM: [
      "_rowstatus",
      "PK",
      "PARENT_PK",
      "PARENT_NM",
      "TCO_COMPANY_PK",
      "PARTNER_ID",
      "PARTNER_NAME",
      "PARTNER_LNAME",
      "PARTNER_FNAME",
      "PARTNER_TYPE",
      "TAX_CODE",
      "ADDR1",
      "ADDR2",
      "ADDR3",
      "PHONE_NO",
      "EMAIL_ADDRESS",
      "FAX_NO",
      "WEB_SITE",
      "CUST_YN",
      "CUST_ACTIVE_YN",
      "INVOICE_TERMS",
      "INVOICE_SCHEDULE",
      "INVOICE_GROUPING",
      "DELIVERY_TERMS",
      "CUST_TRADE_TYPE",
      "CUST_PAYMENT_FORM",
      "CUST_PAYMENT_TEMRS",
      "SALE_PRESENTATIVE",
      "CREDIT_LIMIT",
      "CREDIT_USED",
      "CUST_BANK_ACCOUNT",
      "SALE_DEFAULT_TAX",
      "VEN_YN",
      "VEN_ACTIVE_YN",
      "VEN_PAYMENT_FORM",
      "VEN_PAYMENT_TERMS",
      "VEN_BANK_ACCOUNT",
      "PUR_DEFAULT_TAX",
      "VEN_TRADE_TYPE",
      "TRANS_CURRENCY",
      "NATION",
      "ACTIVE_YN",
      "ANNIVERSARY_DATE",
      "NUMBER_EMPLOYEE",
      "COMPANY_SIZE",
      "COMPANY_CAPITAL",
      "COMPANY_INDUSTY",
      "COMPANY_PRODUCT",
      "TAX_OFFICE",
      "VALID_FROM",
      "VALID_TO",
      "DESCRIPTION",
      "SERIAL_NO",
      "SHORT_NM",
      "FORM_NO",
      "TCO_BPPHOTO_PK",
      "AUTO_YN",
      "VOUCHER_TYPE",
      "VEN_SWIFT_NO",
      "CUS_SWIFT_NO",
      "REPRESENTED_BY",
      "INFO_CRT",
      "MEMO",
      "BILL_TO_PK",
      "BILL_TO_ID",
      "BILL_TO_NAME",
      "DELI_TO_PK",
      "DELI_TO_ID",
      "DELI_TO_NAME",
      "LICENSE_NO",
      "TRANSACTION",
      "CORPORATE_YN",
      "REPRESENTATIVE",
      "WORKDIVISION",
      "NUMBER_BANK",
      "CUST_GROUP",
      "CODE_NM",
      "POSTAL_CODE",
      "PAYMENT_METHOD",
      "PERIOD",
      "DC_RATE",
      "BUSINESS_ITEM",
      "CUS_AREA",
      "CORP_NUMBER",
      "BUSINESS",
      "BUSINESS_CONDITION",
      "TAX_CLASSIFICATION",
      "EXPIRE_DATE_YN",
    ],
    U_DATA: {},
    tab_control: 0,
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg: "",
    txt_Customer: "",
    txt_Tax_Code: "",
    cbo_Type: [],
    sel_Type: "",
    cbo_Transaction: [],
    sel_Transaction: "",
    sel_Use_YN: "Y",
    dxg_gridmaster: [],
    cbo_Voucher_Type: [],
    chk_Auto: "Y",
    cbo_Pay_Method: [],
    cbo_Transaction_C: [],
    cbo_Partner_Type: [],
    TF_Voucher_Type: false,

    cbo_company_size: [],
    cbo_nation: [],
    cbo_trans_ccy: [],

    cbo_Cpay_form: [],
    cbo_sale_dtax: [],
    cbo_invoice_term: [],
    cbo_invoice_schedule: [],
    cbo_invoice_group: [],
    cbo_delivery_term: [],
    cbo_cust_trade: [],
    cbo_cust_pay_term: [],

    cbo_Vpay_form: [],
    cbo_ven_dtax: [],
    cbo_ven_trade: [],
    cbo_cust_group: [],
    cbo_ven_pay_form: [],
    BODY_INIT: 0,
    dxg_Charger: [],
    sel_row_tab_Charger: -1,
    sel_row_tab_Contact: -1,
    sel_row_tab_BizPlace_EI: -1,
    dxg_Contact: [],
    dxg_BizPlace_EI: [],
    delete_action: "",
    isShowLeft: true,
    cols_right: 8,
    cols_left: 4,
    selectIndex: 0,
    dataAttachFiles: [],
    txtFileName: "",
    txtFile: [],
    fileSave: null,
    AttImage: require("@/assets/images/no_image.png"),
    cboGroupType: [],
  }),
  /*############### created #######################*/
  async created() {
    this.U_DATA = this._initArray(this.U_PARAM);
    await this.getCompanyList();
    await this.initHeaderGridVewTab05BizPlace();
     this.getListCodes() ;
  },
  /*############### watch ######################*/
  watch: {
    async "U_DATA.TCO_COMPANY_PK"(val) {
      if (val) {
        this.getCommonCode("TYPE");
        this.getCommonCode("TRANSACTION");
        this.getCommonCode("VOUCHER_TYPE");
        this.getCommonCode("PAY_METHOD");
        this.getCommonCode("TRANS_CY");
        this.getCommonCode("NATION");
        this.getCommonCode("COMP_SIZE");

        this.getCommonCode("PAY_FORM");
        this.getCommonCode("SALE_DTAX");
        this.getCommonCode("INV_TERM");
        this.getCommonCode("INV_SCHEDULE");
        this.getCommonCode("INV_GROUP");
        this.getCommonCode("DELI_TERM");
        this.getCommonCode("CUST_TRADE");
        this.getCommonCode("PAY_TERM");

        this.getCommonCode("VEN_FORM");
        this.getCommonCode("VEN_PAY");
        this.getCommonCode("VEN_TRADE");
        this.getCommonCode("VEN_DTAX");
        this.getCommonCode("CUST_GROUP");
        this.getCommonCode("GROUP_TYPE");

        this.sel_Company = val;
      }
    },
    async "U_DATA.AUTO_YN"(val) {
      if (val) {
        this.TF_Voucher_Type = val == "Y" ? false : true;
        if (val == "N") {
          this.cbo_Voucher_Type = { CODE: "", NAME: "" };
          this.U_DATA.VOUCHER_TYPE = "";
        } else {
          this.getCommonCode("VOUCHER_TYPE");
        }
      }
    },
    BODY_INIT(val) {
      if (val == 1) {
        this.BODY_INIT = 0;
        this.CRT_NEW();
      }
    },
    selectIndex(val) {
      if (val === 9) {
        this.$nextTick(() => {
          if (this.$refs.grdBankAcc.getDataSource().length === 0) {
            this.$refs.grdBankAcc.loadData();
          }
        });
      } else if (val === 11) {
        this.$nextTick(() => {
          if (this.$refs.grdAttachFiles.getDataSource().length === 0) {
            this.$refs.grdAttachFiles.loadData();
          }
        });
      } else if (val === 12) {
        this.$nextTick(() => {
          if (this.$refs.grdConfirmInfor.getDataSource().length === 0) {
            this.$refs.grdConfirmInfor.loadData();
          }
        });
      }
    },
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 300;
    },
    scroll_height() {
      return this.windowHeight / 2 + 20;
    },
    limitHeight2() {
      return this.windowHeight - 750;
    },
    limitHeight3() {
      return this.windowHeight - 650;
    },
  },
  /*############### mounted #######################*/
  mounted() {
    this.sel_Company = this.user.TCO_COMPANY_PK;
    this.BODY_INIT = 1;
  },

  /*############### methods #######################*/
  methods: {
    onCellDbClickConf(_event) {
      if (!this._hasValue(_event.data.PK)) {
        this.showNotification(
          "information",
          this.$t("pls_save_detail_first"),
          ""
        );
        return;
      }

      if (row.column.dataField === "FILE_PATH2") {
        this.$refs.refConfirmImgDialog.masterPK = _event.data.PK;
        this.$refs.refConfirmImgDialog.img_data = _event.data.FILE_CONTENT;
        this.$refs.refConfirmImgDialog.dialogIsShow = true;
      }
    },
    onCellDbClickAtt(_event) {
      let arrayBuffer = _event.data.FILE_CONTENT.data;

      var baseData = new Uint8Array(arrayBuffer);
      saveAs(
        new Blob([baseData], {
          type: "application/octet-stream",
        }),
        [_event.data.FILE_NAME]
      );
    },
    //------------------------------------------------------------------
        async getListCodes() 
        {
            const dsoBiz = { type: "list", selpro: "LG_SEL_WMS_BIZ", para: [ this.sel_Company ] }
            const resultBiz = await this._dsoCall(dsoBiz, "select", false);

            var para = { PK: "", TEXT: this.$t("-select all-") };
           var  push_result = resultBiz;
            push_result.push(para);
            //this.cbo_Transaction = push_result;
            //this.sel_Transaction = "ALL";

            this.bizList =push_result ;// resultBiz ? resultBiz : []
            //this.cbo_Transaction = push_result;
           this.selectedBiz = "ALL";

           
        },
    onDeleteDialog() {
      this.$refs.grdAttachFiles.deleteRows();
    },

    confirmSave() {
      this.$refs.grdAttachFiles.saveData();
    },
    selectedFile(file) {
      if (file == "" || file == "undefined") {
        return;
      }

      this.fileSave = file;
    },
    onCallUploadFile() {
      if (this.txtFile.length == 0 || !this._hasValue(this.U_DATA.PK)) {
        return;
      }

      this.UploadFile();
    },
    async UploadFile() {
      if (this.fileSave) {
        let params = [
          0, //p_tes_file_pk
          "", //table_name
          "TCO_BUSPARTNER", //p_master_table
          this.U_DATA.PK, //p_master_table_pk
        ];
        const fd = new FormData();
        fd.append("file", this.fileSave);
        fd.append("proc", "CW_UPD_CS10010_ATTACH_FILE01");
        fd.append("folder", "CS10010_01");
        fd.append("para", JSON.stringify(params));

        const res = await this.$axios({
          method: "post",
          url: "/dso/uploadfile2",
          data: fd,
        });
        if (res.data.data) {
          this.showNotification(
            "success",
            this.$t("process_success", "common"),
            ""
          );
          // console.log(res.data.data);
          this.fileSave = null;
          this.txtFile = [];
          this.$refs.grdAttachFiles.loadData();
        } else {
          this.showNotification(
            "danger",
            this.$t("error_occurs", "common"),
            ""
          );
        }
      }
    },

    onLoadDataGridView() {
      this.$nextTick(() => {
        this.$refs.grdBankAcc.loadData();
        this.$refs.grdAttachFiles.loadData();
        this.$refs.grdConfirmInfor.loadData();
      });
    },
    // ------------------------------//
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 4;
          this.cols_right = 8;
        } else {
          this.cols_left = 4;
          this.cols_right = 8;
        }
      }
    },
    onScroll() {
      this.scrollInvoked++;
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.user.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_Company = result;
        this.U_DATA.TCO_COMPANY_PK = result[0].PK;
      }
      const dso2 = {
        type: "list",
        selpro: "CW_SEL_CS10010_BIZ_LST",
        para: [""],
      };
      const result2 = await this._dsoCall(dso2, "select", false);
      if (result2) {
        this.lstBiz = result2;
      }
    },
    async getCommonCode(obj) {
      var Param = [];
      switch (obj) {
        case "TYPE":
          this.Param = "CODC0010";
          break;
        case "TRANSACTION":
          this.Param = "TPS0023";
          break;
        case "VOUCHER_TYPE":
          this.Param = "CODC0160";
          break;
        case "PAY_METHOD":
          this.Param = "LGCM0110";
          break;
        case "TRANS_CY":
          this.Param = "LGCM0100";
          break;
        case "NATION":
          this.Param = "NAT";
          break;
        case "COMP_SIZE":
          this.Param = "LGGS0101";
          break;

        case "PAY_FORM":
          this.Param = "LGCM0110";
          break;
        case "SALE_DTAX":
          this.Param = "LGCM0160";
          break;
        case "INV_TERM":
          this.Param = "LGGS0103";
          break;
        case "INV_SCHEDULE":
          this.Param = "LGGS0104";
          break;
        case "INV_GROUP":
          this.Param = "LGGS0105";
          break;
        case "DELI_TERM":
          this.Param = "LGCM0260";
          break;
        case "CUST_TRADE":
          this.Param = "LGCM0140";
          break;
        case "PAY_TERM":
          this.Param = "LGCM0120";
          break;

        case "VEN_FORM":
          this.Param = "LGCM0110";
          break;
        case "VEN_PAY":
          this.Param = "LGCM0120";
          break;
        case "VEN_TRADE":
          this.Param = "LGCM0141";
          break;
        case "VEN_DTAX":
          this.Param = "LGCM0160";
          break;

        case "CUST_GROUP":
          this.Param = "BPG002";
          break;
        case "GROUP_TYPE":
          this.Param = "SYS0010";
          break;
      }
      const result = await this._getCommonCode(this.Param, this.sel_Company);

      // console.log(this.Param + " : "+ result.length)
      if (result.length > 0) {
        switch (obj) {
          case "TYPE":
            this.cbo_Partner_Type = [...result];
            var para = { CODE: "ALL", NAME: this.$t("-select all-") };
            var push_result = result;
            // push_result.push(para);
            this.cbo_Type = push_result;
            this.sel_Type = this.cbo_Type[0].CODE;

            break;
          case "TRANSACTION":
            this.cbo_Transaction_C = [...result];
            var para = { CODE: "ALL", NAME: this.$t("-select all-") };
            push_result = result;
            push_result.push(para);
            this.cbo_Transaction = push_result;
            this.sel_Transaction = "ALL";

            break;
          case "VOUCHER_TYPE":
            this.cbo_Voucher_Type = result;
            break;
          case "PAY_METHOD":
            this.cbo_Pay_Method = result;
            break;
          case "TRANS_CY":
            this.cbo_trans_ccy = result;
            break;
          case "NATION":
            this.cbo_nation = result;
            break;
          case "COMP_SIZE":
            this.cbo_company_size = result;
            break;
          case "PAY_FORM":
            this.cbo_Cpay_form = result;
            break;
          case "SALE_DTAX":
            this.cbo_sale_dtax = result;
            break;
          case "INV_TERM":
            this.cbo_invoice_term = result;
            break;
          case "INV_SCHEDULE":
            this.cbo_invoice_schedule = result;
            break;
          case "INV_GROUP":
            this.cbo_invoice_group = result;
            break;
          case "DELI_TERM":
            this.cbo_delivery_term = result;
            break;
          case "CUST_TRADE":
            this.cbo_cust_trade = result;
            break;
          case "PAY_TERM":
            this.cbo_cust_pay_term = result;
            break;

          case "VEN_FORM":
            this.cbo_Vpay_form = result;
            break;
          case "VEN_PAY":
            this.cbo_ven_pay_form = result;
            break;
          case "VEN_TRADE":
            this.cbo_ven_trade = result;
            break;
          case "VEN_DTAX":
            this.cbo_ven_dtax = result;
            break;

          case "CUST_GROUP":
            var copy_cust_group = result;
            copy_cust_group.unshift({ CODE: "", NAME: "" });
            this.cbo_cust_group = copy_cust_group;
            break;
          case "GROUP_TYPE":
            this.cboGroupType = result;
            break;
        }
      }
    },
    On_change_Tab() {
      //alert(this.selectIndex);
      /*if(this.tab === 0) { this.rbStatus = '1' }
                        else if(this.tab === 1) { this.rbStatus = '2' }
                        else { this.rbStatus = '3' }
                        this.search()*/
    },
    On_Click(obj) {
      switch (obj) {
        case "BIZ_PLACE_ADD":
          /*if (
            this.txtBusplacePK.length != "" ||
            this.txtBuspartnerPK.length != ""
          ) {
            this.$refs.gridViewTab05BizPlace.addRowStruct({
              PK: "",
              TCO_BUSPLACE_PK: this.txtBusplacePK,
              TCO_BUSPARTNER_PK: this.txtBuspartnerPK,
              LOC_NM: this.lstBiz[0].PK,
            });
          } else {
            this.showNotification("warning", this.$t("no_row_selected"), "");
          }*/
                   this.action_dlg = obj; // bizPlaceEiDialog  partnerDialog
                    this.$refs.bizPlaceEiDialog.dialogIsShow = true;
          break;

        case "BIZ_PLACE_SAVE":
          this.$refs.gridViewTab05BizPlace.saveData();
          break;
        case "BIZ_PLACE_DELETE":
          this.$refs.gridViewTab05BizPlace.deleteRows();
          break;
        case "BIZ_PLACE_UNDELETE":
          this.$refs.gridViewTab05BizPlace.unDeleteRows();
          break;
        case "SEARCH":
          this.DXG_GridData(obj);
          break;
        case "DETAIL_CRT":
          this.CRT_DATA();
          break;
        case "SAVE_CRT":
          this.CRT_SAVE("SAVE");
          break;
        case "NEW_CRT":
          this.CRT_NEW();
          break;
        case "DELETE_CRT":
          this.CRT_SAVE("DELETE");
          break;
        case "BILL_TO":
          this.action_dlg = obj;
          this.$refs.partnerDialog.dialogIsShow = true;
          break;
        case "DELI_TO":
          this.action_dlg = obj;
          this.$refs.partnerDialog.dialogIsShow = true;
          break;
        case "CHARGER":
          if (
            this.U_DATA.PK == 0 ||
            this.U_DATA.PK == "" ||
            this.U_DATA.PK == "null"
          ) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "PLS_CHOOSE_ONE_PARTNER_TO_NEW_CHARGER"
            );
            return;
          }
          this.$refs.employeeDialog.dialogIsShow = true;
          break;
        case "CHARGER_SAVE":
          this.DXG_GridData("CHARGER_S");
          break;
        case "CHARGER_DELETE":
          if (this.sel_row_tab_Charger == -1) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "PLS_SELECT_ONE_ROW_TO_DELETE"
            );
            return;
          } else {
            this.delete_action = "CHARGER_D";
            this.$refs.confirm_dialog.showConfirm(
              this.$t("do_you_want_delete"),
              "warning"
            );
          }
          break;
        case "CONTACT":
          if (
            this.U_DATA.PK == 0 ||
            this.U_DATA.PK == "" ||
            this.U_DATA.PK == "null"
          ) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "PLS_CHOOSE_ONE_PARTNER_TO_NEW_CONTACT"
            );
            return;
          }
          var e = {};
          e._rowstatus = "I";
          e.PK = 0;
          e.TCO_BUSPARTNER_PK = this.U_DATA.PK;
          e.CHARGER_NM = "";
          e.CHARGER_POS = "";
          e.PHONE_NO = "";
          e.MOBILE_NO = "";
          e.FAX_NO = "";
          e.EMAIL = "";
          e.URGENT_CONTACT = "";
          e.ADDR = "";
          e.USE_YN = "Y";
          e.VALID_FROM = "";
          e.VALID_TO = "";
          e.DESCRIPTION = "";
          this.dxg_Contact.unshift(e);
          break;
        case "CONTACT_SAVE":
          this.DXG_GridData("CONTACT_S");
          break;
        case "CONTACT_DELETE":
          if (this.sel_row_tab_Contact == -1) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "PLS_SELECT_ONE_ROW_TO_DELETE"
            );
            return;
          } else {
            this.delete_action = "CONTACT_D";
            this.$refs.confirm_dialog.showConfirm(
              this.$t("do_you_want_delete")
            );
          }
          break;
        case "PRINT_CRT":
          this.exportReport();
          break;
        case "PARTNER_ID":
          this.$refs.employeePartnerDialog.dialogIsShow = true;
          break;
        case "BIZ_PLACE_EI":
          if (
            this.U_DATA.PK == 0 ||
            this.U_DATA.PK == "" ||
            this.U_DATA.PK == "null"
          ) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "PLS_CHOOSE_ONE_PARTNER_TO_NEW_CONTACT"
            );
            return;
          }
          e = {};
          e._rowstatus = "I";
          e.PK = 0;
          e.TCO_BUSPARTNER_PK = this.U_DATA.PK;
          e.LOC_ID = "";
          e.LOC_NM = "";
          e.LOC_LNM = "";
          e.LOC_FNM = "";
          e.NATION = "";
          e.REG_NO = "";
          e.TAX_CD = "";
          e.TAX_OFFICE = "";
          e.TCO_BUSPARTNER_ITF_YN = "N";
          e.INTERFACE_DT = "";
          e.INTERFACE_BY = "";
          e.TAX_CODE_TO_USERID = "";
          e.PASSWORDSEND = "";
          e.PASSWORD = "";
          e.TCO_COMPANY_PK = "";
          e.TCO_BUSPLACE_PK = "";
          e.TEI_COMPANY_PK = "";
          e.TEI_CUSTOMER_PK = "";
          this.dxg_BizPlace_EI.unshift(e);
          break;
        case "BIZ_PLACE_EI_NEW":
          this.action_dlg = obj; // bizPlaceEiDialog  partnerDialog
          this.$refs.bizPlaceEiDialog.dialogIsShow = true;
          break;
        case "BIZ_PLACE_EI_SAVE":
          this.DXG_GridData("BIZ_PLACE_EI_S");
          break;
        case "BIZ_PLACE_EI_DELETE":
          if (this.sel_row_tab_Contact == -1) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "PLS_SELECT_ONE_ROW_TO_DELETE"
            );
            return;
          } else {
            this.delete_action = "CONTACT_D";
            this.$refs.confirm_dialog.showConfirm(
              this.$t("do_you_want_delete"),
              "warning"
            );
          }
          break;
        case "BANK_ACC_NEW":
          this.action_dlg = obj; // bizPlaceEiDialog  partnerDialog
          this.$refs.refBeneficiaryDialog.tco_buspartner_pk = this.U_DATA.PK;
          this.$refs.refBeneficiaryDialog.selectedCompany =
            this.U_DATA.TCO_COMPANY_PK;
          this.$refs.refBeneficiaryDialog.dialogIsShow = true;
          break;
        case "BANK_ACC_SAVE":
          this.$refs.grdBankAcc.saveData();
          break;
        case "BANK_ACC_DELETE":
          this.delete_action = "BANK_ACC_DELETE";
          this.$refs.confirm_dialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "CONFIRM_NEW":
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TCO_BUSPARTNER_PK = this.U_DATA.PK;
          insertRow.CONFIRM_NAME = "";
          insertRow.POSITION = "";
          insertRow.EMAIL = "";
          insertRow.USE_YN = "N";
          insertRow.APPLY_FROM = "";
          insertRow.APPLY_TO = "";
          insertRow.PRIORITY = "";
          this.$refs.grdConfirmInfor.addRowStruct(insertRow);
          break;
        case "CONFIRM_SAVE":
          this.$refs.grdConfirmInfor.saveData();
          break;
        case "CONFIRM_DELETE":
          this.delete_action = "CONFIRM_DELETE";
          this.$refs.confirm_dialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
      }
    },
    On_Click_action() {
      switch (this.delete_action) {
        case "CHARGER_D":
          this.dxg_Charger[this.sel_row_tab_Charger]._rowstatus = "D";
          this.DXG_GridData("CHARGER_S");
          break;
        case "CONTACT_D":
          this.dxg_Contact[this.sel_row_tab_Contact]._rowstatus = "D";
          this.DXG_GridData("CONTACT_S");
          break;
        case "BANK_ACC_DELETE":
          this.$refs.grdBankAcc.deleteRows();
          break;
        case "CONFIRM_DELETE":
          this.$refs.grdConfirmInfor.deleteRows();
          break;
      }
    },
    async CRT_DATA() {
      var sp = "CW_SEL_CS10010_02";
      var param = [this.U_DATA.PK];
      const dso = { type: "control", selpro: sp, para: param };
      const result = await this._dsoCall(dso, "select", false);
      //
      const dso2 = {
        type: "select",
        selpro: "CW_SEL_CS10010_BIZ_PLACE_EI",
        para: param,
      };
      const result2 = await this._dsoCall(dso2, "select", false);
      if (result2.rows > 0) {
        this.txtBusplacePK = result2[0].TCO_BUSPLACE_PK;
        this.txtBuspartnerPK = result2[0].TCO_BUSPARTNER_PK;
      }
      if (result) {
        this.U_DATA = { ...result };

        this.DXG_GridData("CHARGER_V");
        this.DXG_GridData("CONTACT_V");
        this.DXG_GridData("BIZ_PLACE_EI");
        this.$refs.grdBankAcc.loadData();
        this.$refs.grdAttachFiles.loadData();
        this.$refs.grdConfirmInfor.loadData();
        this.$refs.gridViewTab05BizPlace.loadData();
      }
    },
    CRT_NEW() {
      this.U_DATA = this._initArray(this.U_PARAM);
      this.U_DATA.PK = 0;

      this.U_DATA.TCO_COMPANY_PK = this.sel_Company;
      this.U_DATA.ACTIVE_YN = "Y";
      this.U_DATA.VALID_FROM = this._CurrentDate("");
      this.U_DATA.VALID_TO = "";
      this.U_DATA.ANNIVERSARY_DATE = this._CurrentDate("");
      this.U_DATA.AUTO_YN = "N";
      this.U_DATA.VOUCHER_TYPE = "NULL";
    },
    async CRT_SAVE(obj) {
      if (
        this.U_DATA.PARTNER_NAME == "" ||
        this.U_DATA.PARTNER_NAME == "null" ||
        this.U_DATA.PARTNER_NAME == null
      ) {
        this.$refs.alertDialog.showAlert(
          "warning",
          "Error",
          "PLS_INPUT_PARTNER_NAME"
        );
        return;
      }
      if (
        this.U_DATA.AUTO_YN == "N" &&
        (this.U_DATA.PARTNER_ID == "" ||
          this.U_DATA.PARTNER_ID == "null" ||
          this.U_DATA.PARTNER_ID == null)
      ) {
        this.$refs.alertDialog.showAlert(
          "warning",
          "Error",
          "PLS_INPUT_PARTNER_ID"
        );
        return;
      }
      var p_action = Number(this.U_DATA.PK) > 0 ? "UPDATE" : "INSERT";
      this.U_DATA.PK = p_action == "INSERT" ? 0 : this.U_DATA.PK;
      this.U_DATA._rowstatus = obj != "DELETE" ? p_action : "DELETE";
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS10010_02",
        updpro: "CW_UPD_CS10010_03",
        para: [this.U_DATA.PK],
        elname: this.U_PARAM,
        data: this.U_DATA,
      };
      const result = await this._dsoCall(dso, "update", true);
      if (result) {
        if (obj == "DELETE") {
          this.On_Click("SEARCH");
          this.DXG_GridData("CHARGER_V");
          this.DXG_GridData("CONTACT_V");
          this.DXG_GridData("BIZ_PLACE_EI");
          this.CRT_NEW();
          this.$refs.grdBankAcc.loadData();
          this.$refs.grdAttachFiles.loadData();
          this.$refs.grdConfirmInfor.loadData();
        } else {
          this.U_DATA = result;
          this.On_Click("SEARCH");
          this.DXG_GridData("CHARGER_V");
          this.DXG_GridData("CONTACT_V");
          this.DXG_GridData("BIZ_PLACE_EI");
          this.$refs.grdBankAcc.loadData();
          this.$refs.grdAttachFiles.loadData();
          this.$refs.grdConfirmInfor.loadData();
          if (result[0].STATUS == "S") {
            //this.DXG_GridData("TAB1");
            //this.DXG_GridData("TAB2");
          } else {
            var color_msg2 = result[0].STATUS == "E" ? "warning" : "success";
            this.showNotification(
              color_msg2,
              this.$t(result[0].ERROR_ID) + " " + result[0].ERROR_NM,
              "",
              5000
            );
          }
        }
      }
    },
    async DXG_GridData(obj) {
      var sp = "";
      switch (obj) {
        case "SEARCH":
          this.sp = "CW_SEL_CS10010_01_1";
          const dso = {
            type: "grid",
            selpro: this.sp,
            para: [
              this.selectedBiz,
              this.txt_Customer,
              this.txt_Tax_Code,
              this.sel_Type,
              this.sel_Use_YN,
              this.sel_Transaction,
            ],
          };
          this.dxg_gridmaster = await this._dsoCall(dso, "select", false);
          break;
        case "CHARGER_V":
          this.sp = "CW_SEL_CS10010_04";
          const dso_charger = {
            type: "grid",
            selpro: this.sp,
            para: [this.U_DATA.PK],
          };
          this.dxg_Charger = await this._dsoCall(dso_charger, "select", false);
          break;
        case "CHARGER_S":
          this.$refs.grid_Charger.instance.saveEditData().then(async () => {
            const dataIsModifiedR = this.dxg_Charger.some(
              (x) => x._rowstatus !== ""
            );
            if (dataIsModifiedR) {
              const dso = {
                type: "grid",
                selpro: "CW_SEL_CS10010_04",
                updpro: "CW_UPD_CS10010_05",
                para: [this.U_DATA.PK],
                elname: [
                  "_rowstatus",
                  "PK",
                  "TCO_BUSPARTNER_PK",
                  "THR_EMPLOYEE_PK",
                  "EMP_ID",
                  "FULL_NAME",
                  "ORG_NM",
                  "DESCRIPTION",
                  "USE_YN",
                  "VALID_FROM",
                  "VALID_TO",
                ],
                data: this.dxg_Charger,
              };
              this.dxg_Charger = await this._dsoCall(dso, "update", true);
            }
          });
          this.sel_row_tab_Charger = -1;
          break;
        case "CONTACT_V":
          this.sp = "CW_SEL_CS10010_06";
          const dso_contact = {
            type: "grid",
            selpro: this.sp,
            para: [this.U_DATA.PK],
          };
          this.dxg_Contact = await this._dsoCall(dso_contact, "select", false);
          break;

        case "CONTACT_S":
          this.$refs.grid_Contact.instance.saveEditData().then(async () => {
            const dataIsModifiedR = this.dxg_Contact.some(
              (x) => x._rowstatus !== ""
            );
            if (dataIsModifiedR) {
              const dso = {
                type: "grid",
                selpro: "CW_SEL_CS10010_06",
                updpro: "CW_UPD_CS10010_07",
                para: [this.U_DATA.PK],
                elname: [
                  "_rowstatus",
                  "PK",
                  "TCO_BUSPARTNER_PK",
                  "CHARGER_NM",
                  "CHARGER_POS",
                  "PHONE_NO",
                  "MOBILE_NO",
                  "FAX_NO",
                  "EMAIL",
                  "URGENT_CONTACT",
                  "ADDR",
                  "USE_YN",
                  "VALID_FROM",
                  "VALID_TO",
                  "DESCRIPTION",
                  "GROUP_TYPE",
                ],
                data: this.dxg_Contact,
              };
              this.dxg_Contact = await this._dsoCall(dso, "update", true);
            }
          });
          this.sel_row_tab_Contact = -1;
          break;
        case "BIZ_PLACE_EI":
          this.sp = "CW_SEL_CS10010_BIZ_PLACE_EI";
          const dso_bizplace = {
            type: "grid",
            selpro: this.sp,
            para: [this.U_DATA.PK],
          };
          this.dxg_BizPlace_EI = await this._dsoCall(
            dso_bizplace,
            "select",
            false
          );
          break;
        case "BIZ_PLACE_EI_S":
          this.$refs.grid_Biz_Place_EI.instance
            .saveEditData()
            .then(async () => {
              const dataIsModifiedR = this.dxg_BizPlace_EI.some(
                (x) => x._rowstatus !== ""
              );
              if (dataIsModifiedR) {
                const dso = {
                  type: "grid",
                  selpro: "CW_SEL_CS10010_BIZ_PLACE_EI",
                  updpro: "CW_UPD_CS10010_BIZ_PLACE_EI",
                  para: [this.U_DATA.PK],
                  elname: [
                    "_rowstatus",
                    "PK",
                    "TCO_BUSPLACE_PK",
                    "LOC_ID",
                    "LOC_NM",
                    "LOC_LNM",
                    "LOC_FNM",
                    "NATION",
                    "REG_NO",
                    "TAX_CD",
                    "TAX_OFFICE",
                    "TCO_COMPANY_PK",
                    "TEI_COMPANY_PK",
                    "TCO_BUSPARTNER_PK",
                    "TEI_CUSTOMER_PK",
                    "TCO_BUSPARTNER_ITF_YN",
                  ],
                  data: this.dxg_BizPlace_EI,
                };
                this.dxg_BizPlace_EI = await this._dsoCall(dso, "update", true);
              }
            });
          this.sel_row_tab_Contact = -1;
          break;
      }
    },
    On_Change_gridmaster(e) {
      if (e.rowType == "data") {
        this.U_DATA.PK = e.data.PK;
        this.On_Click("DETAIL_CRT");
      }
    },
    handleReturnedBizPlaceEi(item) {
       console.log('item=' + item);
       console.log('sel_row_tab_BizPlace_EI' + this.sel_row_tab_BizPlace_EI);
     // if (this.sel_row_tab_BizPlace_EI > -1) {
       /* this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI]._rowstatus = "I";
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].LOC_ID = item.LOC_ID;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].LOC_NM = item.LOC_NM;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].LOC_LNM =
          item.LOC_LNM;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].LOC_FNM =
          item.LOC_FNM;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].NATION = item.NATION;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].REG_NO = item.REG_NO;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TAX_CD = item.TAX_CD;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TAX_OFFICE =
          item.TAX_OFFICE;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TCO_COMPANY_PK =
          item.TCO_COMPANY_PK;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TEI_COMPANY_PK =
          item.TEI_COMPANY_PK;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TCO_BUSPARTNER_PK =
          this.U_DATA.PK;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TEI_CUSTOMER_PK =
          item.TEI_CUSTOMER_PK;
        this.dxg_BizPlace_EI[
          this.sel_row_tab_BizPlace_EI
        ].TCO_BUSPARTNER_ITF_YN = item.TCO_BUSPARTNER_ITF_YN;
        this.dxg_BizPlace_EI[this.sel_row_tab_BizPlace_EI].TCO_BUSPLACE_PK =
          item.PK;*/
          this.txtBusplacePK =  item.PK;
          this.txtBuspartnerPK=  this.U_DATA.PK ; 

          console.log('txtBusplacePK=' + this.txtBusplacePK);
          console.log('txtBuspartnerPK=' + this.txtBuspartnerPK);

          this.$refs.gridViewTab05BizPlace.addRowStruct({
              PK: "",
              TCO_BUSPLACE_PK: this.txtBusplacePK,
              TCO_BUSPARTNER_PK: this.txtBuspartnerPK,
              LOC_NM: this.lstBiz[0].PK,
            });
         // this.txtBuspartnerPK = 
     // }
    },
    handleReturnedBankAcc(item) {
      let insertRow = {};
      insertRow.PK = this._uniqueID();
      insertRow.TCO_BUSPARTNER_PK = this.U_DATA.PK;
      insertRow.TAC_BFBENEFICIARY_PK = item.PK;
      insertRow.CCY = item.CCY;
      insertRow.BEDEFI_BANK_NM = item.BEDEFI_BANK_NM;
      insertRow.ACCOUNT_NO = item.ACCOUNT_NO;
      insertRow.BEDEFI_NM = item.BEDEFI_NM;
      this.$refs.grdBankAcc.addRowStruct(insertRow);
    },
    handleReturnedPartner(data) {
      switch (this.action_dlg) {
        case "BILL_TO":
          this.U_DATA.BILL_TO_PK = `${data.PK}`;
          this.U_DATA.BILL_TO_ID = `${data.BILL_TO_ID}`;
          this.U_DATA.BILL_TO_NAME = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
          break;
        case "DELI_TO":
          this.U_DATA.DELI_TO_PK = `${data.PK}`;
          this.U_DATA.DELI_TO_ID = `${data.BILL_TO_ID}`;
          this.U_DATA.DELI_TO_NAME = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
          break;
      }
      //this.U_DATA.SUPPLIER_NM = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
    },
    rowUpdated_Charger(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "I") {
          e.data._rowstatus = "U";
        }
      }
    },
    OnClick_Charger(e) {
      this.sel_row_tab_Charger = e.rowIndex;
    },
    rowUpdated_Contact(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "I") {
          e.data._rowstatus = "U";
        }
      }
    },
    OnClick_Contact(e) {
      this.sel_row_tab_Contact = e.rowIndex;
    },
    OnClick_BizPlace_EI(data) {
      // console.log(data);
      this.sel_row_tab_BizPlace_EI = data.rowIndex;
    },
    CallBack_EMP(item) {
      if (item) {
        //console.log(item);
        if (this.sel_row_tab_Charger == -1) {
          for (var i = 0; i < item.length; i++) {
            let newRow = {
              _rowstatus: "I",
              PK: 0,
              TCO_BUSPARTNER_PK: this.U_DATA.PK,
              THR_EMPLOYEE_PK: item[i].PK,
              ORG_NM: item[i].ORG_NM,
              EMP_ID: item[i].EMP_ID,
              FULL_NAME: item[i].FULL_NAME,
            };
            this.dxg_Charger.unshift(newRow);
          }
          this.$refs.grid_Charger.instance.refresh();
        } else {
          // console.log(this.sel_row_tab_Charger);
          this.dxg_Charger[this.sel_row_tab_Charger].THR_EMPLOYEE_PK =
            item[0].PK;
          this.dxg_Charger[this.sel_row_tab_Charger].ORG_NM = item[0].ORG_NM;
          this.dxg_Charger[this.sel_row_tab_Charger].EMP_ID = item[0].EMP_ID;
          this.dxg_Charger[this.sel_row_tab_Charger].FULL_NAME =
            item[0].FULL_NAME;
        }
      }
      this.sel_row_tab_Charger = -1;
    },
    CallBack_PARTNEREMP(item) {
      if (item) {
        // console.log(item)
        this.U_DATA.PARTNER_ID = item.EMP_ID;
        this.U_DATA.PARTNER_NAME = item.FULL_NAME;
        this.U_DATA.PARTNER_LNAME = item.FULL_FNAME;
        this.U_DATA.PHONE_NO = item.TEL;
        this.U_DATA.ADDR1 = item.PERMANENT_ADDR;
        this.U_DATA.PARTNER_TYPE = "40";
        this.U_DATA.AUTO_YN = "N";
      }
    },
    CallBack_DLG() {},
    OnDBClick_Charger(e) {
      if (e.columnIndex < 3) {
        this.On_Click("CHARGER");
      }
    },
    OnDBClick_BizPlace_EI(e) {
      if (e.columnIndex < 3) {
        this.On_Click("BIZ_PLACE_EI_NEW");
      }
    },
    valueChanged(e, colName, rowPK, p_action) {
      const newValue = e ? "Y" : "N";
      this.changeValue(newValue, colName, rowPK, p_action);
    },
    changeValue(value, key, pk, p_action) {
      if (p_action == "CHARGER") {
        this.dxg_Charger.map((item, index) => {
          if (item.PK === pk) {
            this.$set(item, key, value);
            if (item.PK && item._rowstatus !== "I") {
              item._rowstatus = "U";
            }
          }
        });
      } else {
        this.dxg_Contact.map((item, index) => {
          if (item.PK === pk) {
            this.$set(item, key, value);
            if (item.PK && item._rowstatus !== "I") {
              item._rowstatus = "U";
            }
          }
        });
      }
    },
    DLG_POP() {},
    async exportReport() {
      let report_path = "report/80/15/rpt_80150010.xlsx";
      let hiddenCols = [];
      let excel = [];
      //setup allow col
      excel = [
        {
          sheet: 1,
          insertRange: [
            {
              range: "A1:E3",
              proc: "ac_rpt_6020020_m",
              params: [this.U_DATA.TCO_COMPANY_PK],
            }, //header
          ],
          insertRows: [
            {
              sequence: "break",
              startRow: 6,
              proc: "ac_rpt_80150010",
              params: [this.U_DATA.TCO_COMPANY_PK],
              dateColumns: ["CRT_DT", "MOD_DT"],
              stringColumns: [
                "PARTNER_ID",
                "PARTNER_NAME",
                "PARTNER_LNAME",
                "PARTNER_FNAME",
                "ADDR1",
                "PHONE_NO",
                "FAX_NO",
                "WEB_SITE",
                "TAX_CODE",
                "CRT_BY",
                "MOD_BY",
              ],

              /* total: [
                                    {   column: "ACCOUNT_NO", isDisplay: true, type: "SUM", text: this.$t("excel_total_record") , isMerge: false, merge: { from: 2, to: 8 }    }, //"Total $[0]: $[1] record(s) "
                                    {   column: null, isDisplay: true, type: "SUM", text: this.$t("excel_grand_record"), isMerge: true, isGrandTotal: true , font: {  size: 18, bold: true } , merge: { from: 1, to: 8 }  }, //"Grand total: $[1] record(s) "
                                    ]*/
            },
          ],
          hideColumns: hiddenCols,
        },
      ];
      if (!report_path) {
        this.salaryStatus = this.$t("template_not_available");
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: { template: report_path, excel: JSON.stringify(excel) },
      });
      if (res && res.size > 0) {
        let blob = new Blob([res], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        let url = window.URL.createObjectURL(blob);
        window.open(url);
        this.salaryStatus = this.$t("complete");
      } else {
        //this.showNotification( "danger", this.$t("fail_to_export_report"),  "",  4000 );
        this.salaryStatus = this.$t("fail_to_export_report");
      }
    },

    // code process tab05 biz_place. code by vng-279 quang truong
    initHeaderGridVewTab05BizPlace() {
      this.headerGridVewTab05BizPlace = [
        // PK, TCO_BUSPLACE_PK, TCO_BUSPARTNER_PK, LOC_NM
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: "100",
          allowEditing: false,
          visible: false,
        },
        // {
        //   dataField: "TCO_BUSPLACE_PK",
        //   caption: this.$t("tco_busplace_pk"),
        //   width: "100",
        //   allowEditing: false,
        //   visible: false,
        // },
        {
          dataField: "TCO_BUSPARTNER_PK",
          caption: this.$t("tco_buspartner_pk"),
          width: "100",
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "TCO_BUSPLACE_PK",
          caption: this.$t("biz_name"),
          width: 280,
          allowEditing: true,
          visible: true,
          lookup: {
            displayExpr: "BIZ_NAME",
            valueExpr: "PK",
            dataSource: this.lstBiz,
          },
        },
      ];
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
