<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
      <v-col md="3" v-if="isShowLeft">
        <v-row class="pt-1" dense>
          <v-col md="9">
            <BaseInput :label="$t('customer')" v-model="modelSearch.CUSTOMER"/>
          </v-col>
          <v-col md="3" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('search')"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="9">
            <BaseInput :label="$t('tax_code')" v-model="modelSearch.TAX_CODE"/>
          </v-col>
            <v-col md="3">
              <BaseSelect :label="$t('type')" v-model="modelSearch.TYPE" :lstData="dataSearchList.typeList" item-text="NAME" item-value="CODE"/>
            </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView
              ref="grdSearch"
              select_mode="Single"
              :max_height="730"
              :header="headerList.grdSearch"
              sel_procedure="SP_SEL_SH00040_NOCACHE"
              :filter_paras="[
                this.modelSearch.CUSTOMER,
                this.modelSearch.TAX_CODE,
                this.modelSearch.TYPE,
              ]"
              @cellClick="onClick('grdSearchClick')"
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="isShowLeft ? 9 : 12">
          <v-row class="pt-1" dense>
            <v-col md="1" class="d-flex justify-start">
              <BaseButton btn_type="icon" :icon_type="this.isShowLeft ? 'left' : 'right'" :btn_text="$t(this.isShowLeft ? 'hide' : 'show')" @onclick="isShowLeft = !isShowLeft"/>
            </v-col>
            <v-col md="3">
              <BaseInput readonly :label="$t('partner_company')" v-model="modelMaster.PARTNER_COMPANY"/>
            </v-col>
            <v-col md="3">
              <BaseSelect :label="$t('voucher_type')" v-model="modelMaster.VOUCHER_TYPE" :lstData="dataMasterList.voucherTypeList" item-text="NAME" item-value="CODE" :text_all="$t('none')" disabled/>
            </v-col>
            <v-col md="1" class="d-flex justify-center">
              <BaseCheckbox :label="$t('auto')" v-model="modelMaster.AUTO_YN" true-value="Y" false-value="N" disabled/>
            </v-col>
            <v-col md="2">
              <BaseInput readonly :label="$t('info')" v-model="modelMaster.INFO"/>
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newMaster')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteMaster')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveMaster')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="excel" @onclick="onClick('excel')" :disabled="isProcessing"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="4">
              <BaseSelect :label="$t('company')" v-model="modelMaster.TCO_COMPANY_PK" :lstData="dataMasterList.companyList" item-text="TEXT" item-value="PK"/>
            </v-col>
            <v-col md="4">
              <BaseSelect :label="$t('partner_type')" v-model="modelMaster.PARTNER_TYPE" :lstData="dataMasterList.partnerTypeList" item-text="NAME" item-value="CODE"/>
            </v-col>
            <v-col md="4">
              <BaseInput readonly :label="$t('tax_code')" v-model="modelMaster.TAX_CODE"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="4">
              <BaseInput :label="$t('partner_id')" v-model="modelMaster.PARTNER_ID"/>
            </v-col>
            <v-col md="8">
              <BaseInput :label="$t('partner_name')" v-model="modelMaster.PARTNER_NAME"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput :label="$t('local_name')" v-model="modelMaster.PARTNER_LNAME"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput :label="$t('short_name')" v-model="modelMaster.SHORT_NM"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput :label="$t('foreign_name')" v-model="modelMaster.PARTNER_FNAME"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="6">
              <BaseInput :label="$t('address_1')" v-model="modelMaster.ADDR1"/>
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('address_2')" v-model="modelMaster.ADDR2"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput :label="$t('description')" v-model="modelMaster.DESCRIPTION"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="3">
              <BaseInput :label="$t('phone')" v-model="modelMaster.PHONE_NO"/>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('fax')" v-model="modelMaster.FAX_NO"/>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('email')" v-model="modelMaster.EMAIL_ADDRESS"/>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('website')" v-model="modelMaster.WEB_SITE"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('general_info')">
                  <v-row dense>
                    <v-col md="6" class="d-flex justify-right">
                      <BaseCheckbox :label="$t('active')" v-model="modelMaster.ACTIVE_YN" true-value="Y" false-value="N"/>
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker today v-model="modelMaster.ANNIVERSARY_DATE" :label="$t('anniversary')"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseInput :label="$t('tax_office')" v-model="modelMaster.TAX_OFFICE"/>
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker today v-model="modelMaster.VALID_FROM" :label="$t('valid_from')"/>
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker today v-model="modelMaster.VALID_TO" :label="$t('valid_to')"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseInput :label="$t('number_of_employee')" v-model="modelMaster.NUMBER_EMPLOYEE"/>
                    </v-col>
                    <v-col md="3">
                      <BaseInput :label="$t('serial_no')" v-model="modelMaster.SERIAL_NO"/>
                    </v-col>
                    <v-col md="3">
                      <BaseInput :label="$t('form_no')" v-model="modelMaster.FORM_NO"/>
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="6">
                      <v-row class="pt-1" dense>
                        <v-col md="12">
                          <BaseInput :label="$t('capital')" v-model="modelMaster.COMPANY_CAPITAL"/>
                        </v-col>
                      </v-row>
                      <v-row class="pt-1" dense>
                        <v-col md="6">
                          <BaseSelect :label="$t('company_size')" v-model="modelMaster.COMPANY_SIZE" :lstData="dataMasterList.companySizeList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                        <v-col md="6">
                          <BaseSelect :label="$t('nation')" v-model="modelMaster.NATION" :lstData="dataMasterList.nationList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                      </v-row>
                      <v-row class="pt-1" dense>
                        <v-col md="12">
                          <BaseSelect :label="$t('transaction_currency')" v-model="modelMaster.TRANS_CURRENCY" :lstData="dataMasterList.transCurrencyList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                      </v-row>
                      <v-row class="pt-1" dense>
                        <v-col md="12">
                          <BaseSelect :label="$t('industrial_zone')" v-model="modelMaster.INDUSTRIAL_ZONE" :lstData="dataMasterList.industrialZoneList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                      </v-row>
                      <v-row class="pt-1" dense>
                        <v-col md="12">
                          <BaseInput :label="$t('company_product')" v-model="modelMaster.COMPANY_PRODUCT"/>
                        </v-col>
                      </v-row>
                      <v-row class="pt-1" dense>
                        <v-col md="12">
                          <BaseInput :label="$t('represented_by')" v-model="modelMaster.REPRESENTED_BY"/>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col md="6" align="center">
                      <BasePhoto v-model="modelMaster.TCO_BPPHOTO_PK" :table_name="'TCO_BPPHOTO'" ref="photo"></BasePhoto>
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('customer')">
                  <v-row dense>
                    <v-col md="3" class="d-flex justify-right">
                      <BaseCheckbox :label="$t('customer')" v-model="modelMaster.CUST_YN" true-value="Y" false-value="N"/>
                    </v-col>
                    <v-col md="3" class="d-flex justify-right">
                      <BaseCheckbox :label="$t('active')" v-model="modelMaster.CUST_ACTIVE_YN" true-value="Y" false-value="N"/>
                    </v-col>
                    <v-col md="6">
                      <BaseSelect :label="$t('payment_form')" v-model="modelMaster.CUST_PAYMENT_FORM" :lstData="dataMasterList.custPaymentFormList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('invoice_terms')" v-model="modelMaster.INVOICE_TERMS" :lstData="dataMasterList.invoiceTermsList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseSelect :label="$t('sale_default_tax')" v-model="modelMaster.SALE_DEFAULT_TAX" :lstData="dataMasterList.saleDefaultTaxList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('invoice_schedule')" v-model="modelMaster.INVOICE_SCHEDULE" :lstData="dataMasterList.invoiceScheduleList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('credit_limit')" v-model="modelMaster.CREDIT_LIMIT"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('invoice_grouping')" v-model="modelMaster.INVOICE_GROUPING" :lstData="dataMasterList.invoiceGroupingList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('credit_used')" v-model="modelMaster.CREDIT_USED"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('delivery_terms')" v-model="modelMaster.DELIVERY_TERMS" :lstData="dataMasterList.deliveryTermsList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('bank_account')" v-model="modelMaster.CUST_BANK_ACCOUNT"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('cust_trade_type')" v-model="modelMaster.CUST_TRADE_TYPE" :lstData="dataMasterList.custTradeTypeList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('swift_no')" v-model="modelMaster.CUS_SWIFT_NO"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('cust_payment_terms')" v-model="modelMaster.CUST_PAYMENT_TEMRS" :lstData="dataMasterList.custPaymentTermsList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('sale_presentative')" v-model="modelMaster.SALE_PRESENTATIVE"/>
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('vendor')">
                  <v-row dense>
                    <v-col md="3" class="d-flex justify-right">
                      <BaseCheckbox :label="$t('vendor')" v-model="modelMaster.VEN_YN" true-value="Y" false-value="N"/>
                    </v-col>
                    <v-col md="3" class="d-flex justify-right">
                      <BaseCheckbox :label="$t('active')" v-model="modelMaster.VEN_ACTIVE_YN" true-value="Y" false-value="N"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('payment_form')" v-model="modelMaster.VEN_PAYMENT_FORM" :lstData="dataMasterList.vendorPaymentFormList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('bank_account')" v-model="modelMaster.VEN_BANK_ACCOUNT"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('payment_terms')" v-model="modelMaster.VEN_PAYMENT_TERMS" :lstData="dataMasterList.venPaymentTermsList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('swift_no')" v-model="modelMaster.VEN_SWIFT_NO"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('trade_type')" v-model="modelMaster.VEN_TRADE_TYPE" :lstData="dataMasterList.venTradeTypeList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="6">
                      <BaseSelect :label="$t('default_tax')" v-model="modelMaster.PUR_DEFAULT_TAX" :lstData="dataMasterList.purDefaultTaxList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('charger')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newCharger')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteCharger')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveCharger')" :disabled="isProcessing"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView
                        ref="grdCharger"
                        :max_height="330"
                        :header="headerList.grdCharger"
                        sel_procedure="SP_SEL_SH00040_CHARGER_NOCACHE"
                        upd_procedure="SP_UPD_SH00040_CHARGER_NOCACHE"
                        :filter_paras="[modelMaster.PK]"
                        :update_paras="[
                          'PK',
                          'TCO_BUSPARTNER_PK',
                          'THR_EMPLOYEE_PK',
                          'DESCRIPTION',
                          'USE_YN',
                          'VALID_FROM',
                          'VALID_TO',
                        ]"
                        @cellDblClick="cellDblClickCharger"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('contact')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newContact')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteContact')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveContact')" :disabled="isProcessing"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView
                        ref="grdContact"
                        :max_height="330"
                        :header="headerList.grdContact"
                        @row-updated="rowUpdatedContact"
                        sel_procedure="SP_SEL_SH00040_CONTACT_NOCACHE"
                        upd_procedure="SP_UPD_SH00040_CONTACT_NOCACHE"
                        :filter_paras="[modelMaster.PK]"
                        :update_paras="[
                          'PK',
                          'TCO_BUSPARTNER_PK',
                          'CHARGER_NM',
                          'CHARGER_POS',
                          'PHONE_NO',
                          'MOBILE_NO',
                          'FAX_NO',
                          'EMAIL',
                          'URGENT_CONTACT',
                          'ADDR',
                          'USE_YN',
                          'VALID_FROM',
                          'VALID_TO',
                          'DESCRIPTION',
                        ]"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('biz_place')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newBizPlace')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteBizPlace')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveBizPlace')" :disabled="isProcessing"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView
                        ref="grdBizPlace"
                        :max_height="330"
                        :header="headerList.grdBizPlace"
                        @row-updated="rowUpdatedBizPlace"
                        sel_procedure="SP_SEL_SH00040_BIZ_PLACE_NOCACHE"
                        upd_procedure="SP_UPD_SH00040_BIZ_PLACE_NOCACHE"
                        :filter_paras="[modelMaster.PK]"
                        :update_paras="[
                          'PK',
                          'TCO_BUSPARTNER_PK',
                          'LOC_ID',
                          'LOC_NM',
                          'LOC_LNM',
                          'LOC_FNM',
                          'NATION',
                          'REG_NO',
                          'TAX_CD',
                          'TAX_OFFICE',
                          'REPRESENTATIVE',
                          'ZIP_CODE',
                          'ADDR_NM1',
                          'ADDR_LNM1',
                          'ADDR_NM2',
                          'ADDR_LNM2',
                          'ADDR_NM3',
                          'ADDR_LNM3',
                          'PHONE_NO',
                          'FAX_NO',
                          'BIZ_TYPE',
                          'BIZ_ITEM',
                          'BIZ_GRP',
                          'DESCRIPTION',
                          'USE_YN',
                          'ST_DATE',
                          'END_DATE',
                        ]"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('location')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newLocation')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteLocation')" :disabled="isProcessing"/>
                      <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveLocation')" :disabled="isProcessing"/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView
                        ref="grdLocation"
                        :max_height="330"
                        :header="headerList.grdLocation"
                        @row-updated="rowUpdatedLocation"
                        sel_procedure="SP_SEL_SH00040_LOCATION_NOCACHE"
                        upd_procedure="SP_UPD_SH00040_LOCATION_NOCACHE"
                        :filter_paras="[modelMaster.PK]"
                        :update_paras="[
                          'PK',
                          'TCO_BUSPARTNER_PK',
                          'LOC_NM',
                          'LOC_LNM',
                          'LOC_FNM',
                          'CHARGER_NM',
                          'SALEORDERLOC_YN',
                          'DILIVERYLOC_YN',
                          'COLLECTIONLOC_YN',
                          'ZIP_CODE',
                          'ADDR1',
                          'ADDR2',
                          'ADDR3',
                          'PHONE_NO',
                          'FAX_NO',
                          'EMAIL',
                          'USE_YN',
                          'TRFR_DATE',
                          'TRTO_DATE',
                          'DESCRIPTION',
                        ]"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('memo')">
                  <v-row dense>
                    <v-col md="12">
                      <BaseTextarea rows="13" :label="$t('memo')" v-model="modelMaster.MEMO"/>
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>
            </v-col>
          </v-row>
      </v-col>
    </v-row>
    <EmployeeDialog ref="refEmployee" @callBackData="callBackEmployee"/>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },
  data: () => ({
    isShowLeft: true,
    headerList:{
      grdSearch: [],
      grdCharger: [],
      grdContact: [],
      grdBizPlace: [],
      grdLocation: [],
    },
    dataSearchList: {
      typeList: [],
    },
    modelSearch: {
      CUSTOMER : null,
      TAX_CODE : null,
      TYPE: null,
    },
    dataMasterList:{
      voucherTypeList: [],
      companyList: [],
      partnerTypeList: [],
      nationList: [],
      companySizeList: [],
      transCurrencyList: [],
      invoiceTermsList: [],
      invoiceScheduleList: [],
      invoiceGroupingList: [],
      deliveryTermsList: [],
      custTradeTypeList: [],
      venTradeTypeList: [],
      custPaymentTermsList: [],
      venPaymentTermsList: [],
      custPaymentFormList: [],
      vendorPaymentFormList: [],
      saleDefaultTaxList: [],
      purDefaultTaxList: [],
    },
    modelMaster: {
      _rowstatus: null,
      PK: null,
      PARENT_PK: null,
      PARTNER_COM: null,
      TCO_COMPANY_PK: null,
      PARTNER_ID: null,
      PARTNER_NAME: null,
      PARTNER_LNAME: null,
      PARTNER_FNAME: null,
      PARTNER_TYPE_2: null,
      TAX_CODE: null,
      ADDR1: null,
      ADDR2: null,
      ADDR3: null,
      PHONE_NO: null,
      EMAIL_ADDRESS: null,
      FAX_NO: null,
      WEB_SITE: null,
      CUST_YN: null,
      CUST_ACTIVE_YN: null,
      INVOICE_TERMS: null,
      INVOICE_SCHEDULE: null,
      INVOICE_GROUPING: null,
      DELIVERY_TERMS: null,
      CUST_TRADE_TYPE: null,
      CUST_PAYMENT_FORM: null,
      CUST_PAYMENT_TEMRS: null,
      SALE_PRESENTATIVE: null,
      CREDIT_LIMIT: null,
      CREDIT_USED: null,
      CUST_BANK_ACCOUNT: null,
      SALE_DEFAULT_TAX: null,
      VEN_YN: null,
      VEN_ACTIVE_YN: null,
      VEN_PAYMENT_FORM: null,
      VEN_PAYMENT_TERMS: null,
      VEN_BANK_ACCOUNT: null,
      PUR_DEFAULT_TAX: null,
      VEN_TRADE_TYPE: null,
      TRANS_CURRENCY: null,
      NATION: null,
      ACTIVE_YN: null,
      ANNIVERSARY_DATE: null,
      NUMBER_EMPLOYEE: null,
      COMPANY_SIZE: null,
      COMPANY_CAPITAL: null,
      COMPANY_INDUSTY: null,
      COMPANY_PRODUCT: null,
      TAX_OFFICE: null,
      VALID_FROM: null,
      VALID_TO: null,
      DESCRIPTION: null,
      SERIAL_NO: null,
      SHORT_NM: null,
      FORM_NO: null,
      TCO_BPPHOTO_PK: null,
      AUTO_YN: null,
      VOUCHER_TYPE: null,
      VEN_SWIFT_NO: null,
      CUS_SWIFT_NO: null,
      REPRESENTED_BY: null,
      INFO: null,
      MEMO: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModel();
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "grdSearchClick":
          this.modelMaster.PK = this.$refs.grdSearch.selectedDatas[0].PK;
          this.dsoMaster("select");
          break;
        case "excel":
          this.report("xlsx");
          break;
        case "newMaster":
          this.initModel();
          break;
        case "deleteMaster":
          if(this.modelMaster.PK){
            this.modelMaster._rowstatus = "d";
            this.dsoMaster("update");
            this.$refs.grdSearch.loadData();
          }
          break;
        case "saveMaster":
          if (this.modelMaster.PARTNER_ID == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_partner_id"));
            return;
          }
          else if (this.modelMaster.PARTNER_NAME == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_partner_name"));
            return;
          }
          else{
            await this.$refs.photo.Save();
            this.dsoMaster("update");
            this.onClick("saveCharger");
            this.onClick("saveContact");
            this.onClick("saveBizPlace");
            this.onClick("saveLocation");
          }
          break;
        case "newCharger":
          this.$refs.grdCharger.addRowStruct({
            PK: null,
            TCO_BUSPARTNER_PK: this.modelMaster.PK,
            THR_EMPLOYEE_PK: null,
            EMP_ID: null,
            FULL_NAME: null,
            ORG_NM: null,
            DESCRIPTION: null,
            USE_YN: null,
            VALID_FROM: null,
            VALID_TO: null,
          });
          break;
        case "deleteCharger":
          this.$refs.grdCharger.deleteRows();
          break;
        case "saveCharger":
          this.$refs.grdCharger.saveData();
          break;
        case "newContact":
          this.$refs.grdContact.addRowStruct({
            PK: null,
            TCO_BUSPARTNER_PK: this.modelMaster.PK,
            CHARGER_NM: null,
            CHARGER_POS: null,
            PHONE_NO: null,
            MOBILE_NO: null,
            FAX_NO: null,
            EMAIL: null,
            URGENT_CONTACT: null,
            ADDR: null,
            USE_YN: null,
            VALID_FROM: null,
            VALID_TO: null,
            DESCRIPTION: null,
          });
          break;
        case "deleteContact":
          this.$refs.grdContact.deleteRows();
          break;
        case "saveContact":
          this.$refs.grdContact.saveData();
          break;
        case "newBizPlace":
          this.$refs.grdBizPlace.addRowStruct({
            PK: null,
            TCO_BUSPARTNER_PK: this.modelMaster.PK,
            LOC_ID: null,
            LOC_NM: null,
            LOC_LNM: null,
            LOC_FNM: null,
            NATION: null,
            REG_NO: null,
            TAX_CD: null,
            TAX_OFFICE: null,
            REPRESENTATIVE: null,
            ZIP_CODE: null,
            ADDR_NM1: null,
            ADDR_LNM1: null,
            ADDR_NM2: null,
            ADDR_LNM2: null,
            ADDR_NM3: null,
            ADDR_LNM3: null,
            PHONE_NO: null,
            FAX_NO: null,
            BIZ_TYPE: null,
            BIZ_ITEM: null,
            BIZ_GRP: null,
            DESCRIPTION: null,
            USE_YN: null,
            ST_DATE: null,
            END_DATE: null,
          });
          break;
        case "deleteBizPlace":
          this.$refs.grdBizPlace.deleteRows();
          break;
        case "saveBizPlace":
          this.$refs.grdBizPlace.saveData();
          break;
        case "newLocation":
          this.$refs.grdLocation.addRowStruct({
            PK: null,
            TCO_BUSPARTNER_PK: this.modelMaster.PK,
            LOC_NM: null,
            LOC_LNM: null,
            LOC_FNM: null,
            CHARGER_NM: null,
            SALEORDERLOC_YN: null,
            DILIVERYLOC_YN: null,
            COLLECTIONLOC_YN: null,
            ZIP_CODE: null,
            ADDR1: null,
            ADDR2: null,
            ADDR3: null,
            PHONE_NO: null,
            FAX_NO: null,
            EMAIL: null,
            USE_YN: null,
            TRFR_DATE: null,
            TRTO_DATE: null,
            DESCRIPTION: null,
          });
          break;
        case "deleteLocation":
          this.$refs.grdLocation.deleteRows();
          break;
        case "saveLocation":
          this.$refs.grdLocation.saveData();
          break;
      }
    },

    async dsoMaster(action){
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH00040_M_NOCACHE",
        updpro: "SP_UPD_SH00040_M_NOCACHE",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "PARENT_PK",
          "PARTNER_COM",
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
          "INFO",
          "MEMO",
        ],
        data: this.modelMaster,
      }, action, false).then((res) => {
        if(res){
          switch(action){
            case "select":
              this.modelMaster = {...res};
              this.modelMaster._rowstatus = "u";
              this.$refs.grdCharger.loadData();
              this.$refs.grdContact.loadData();
              this.$refs.grdBizPlace.loadData();
              this.$refs.grdLocation.loadData();
              break;
            case "update":
              switch(this.modelMaster._rowstatus){
                case "i":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  this.onClick("search");
                  break
                case "u":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  break;
                case "d":
                  this.onClick('newMaster');
                  break;
              }
              break;
            }
          }
      });
    },

    cellDblClickCharger(e) {
      if (e.column.dataField == "EMP_ID" || e.column.dataField == "FULL_NAME" || e.column.dataField == "ORG_NM") {
        this.$refs.refEmployee.dialogIsShow = true;
      }
    },

    callBackEmployee(data){
      this.$refs.grdCharger.selectedDatas[0].THR_EMPLOYEE_PK = data.PK;
      this.$refs.grdCharger.selectedDatas[0].EMP_ID = data.EMP_ID;
      this.$refs.grdCharger.selectedDatas[0].FULL_NAME = data.FULL_NAME;
      this.$refs.grdCharger.selectedDatas[0].ORG_NM = data.ORG_NM;
    },

    async initHeaderList(){
      this.headerList.grdSearch = 
      [
        {
          dataField: "PARTNER_ID",
          caption: this.$t("id"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("name"),
          allowEditing: false,
        },
        {
          dataField: "TAX_CODE",
          caption: this.$t("tax_code"),
          allowEditing: false,
        },
      ];

      this.headerList.grdCharger = 
      [
        {
          dataField: "EMP_ID",
          caption: this.$t("employee_id"),
        },
        {
          dataField: "FULL_NAME",
          caption: this.$t("employee_name"),
        },
        {
          dataField: "ORG_NM",
          caption: this.$t("department"),
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("descriptionn"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use"),
          dataType: "checkbox",
        },
        {
          dataField: "VALID_FROM",
          caption: this.$t("valid_from"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "VALID_TO",
          caption: this.$t("valid_to"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
      ];

      this.headerList.grdContact = 
      [
        {
          dataField: "CHARGER_NM",
          caption: this.$t("charger_name"),
        },
        {
          dataField: "CHARGER_POS",
          caption: this.$t("charger_pos"),
        },
        {
          dataField: "PHONE_NO",
          caption: this.$t("phone_no"),
        },
        {
          dataField: "MOBILE_NO",
          caption: this.$t("mobile_no"),
        },
        {
          dataField: "FAX_NO",
          caption: this.$t("fax_no"),
        },
        {
          dataField: "EMAIL",
          caption: this.$t("email"),
        },
        {
          dataField: "URGENT_CONTACT",
          caption: this.$t("urgent_contact"),
        },
        {
          dataField: "ADDR",
          caption: this.$t("address"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use"),
          dataType: "checkbox",
        },
        {
          dataField: "VALID_FROM",
          caption: this.$t("valid_from"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "VALID_TO",
          caption: this.$t("valid_to"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("descriptionn"),
        },
      ];

      this.headerList.grdBizPlace = 
      [
        {
          dataField: "LOC_ID",
          caption: this.$t("loc_id"),
        },
        {
          dataField: "LOC_NM",
          caption: this.$t("loc_name"),
        },
        {
          dataField: "LOC_LNM",
          caption: this.$t("loc_lname"),
        },
        {
          dataField: "LOC_FNM",
          caption: this.$t("loc_fname"),
        },
        {
          dataField: "NATION",
          caption: this.$t("nation"),
        },
        {
          dataField: "REG_NO",
          caption: this.$t("reg_no"),
        },
        {
          dataField: "TAX_CD",
          caption: this.$t("tax_cd"),
        },
        {
          dataField: "TAX_OFFICE",
          caption: this.$t("tax_office"),
        },
        {
          dataField: "REPRESENTATIVE",
          caption: this.$t("representative"),
        },
        {
          dataField: "ZIP_CODE",
          caption: this.$t("zip_code"),
        },
        {
          dataField: "ADDR_NM1",
          caption: this.$t("address_name_1"),
        },
        {
          dataField: "ADDR_LNM1",
          caption: this.$t("address_lname_1"),
        },
        {
          dataField: "ADDR_NM2",
          caption: this.$t("address_name_2"),
        },
        {
          dataField: "ADDR_LNM2",
          caption: this.$t("address_lname_2"),
        },
        {
          dataField: "ADDR_NM3",
          caption: this.$t("address_name_3"),
        },
        {
          dataField: "ADDR_LNM3",
          caption: this.$t("address_lname_3"),
        },
        {
          dataField: "PHONE_NO",
          caption: this.$t("phone_no"),
        },
        {
          dataField: "FAX_NO",
          caption: this.$t("fax_no"),
        },
        {
          dataField: "BIZ_TYPE",
          caption: this.$t("biz_type"),
        },
        {
          dataField: "BIZ_ITEM",
          caption: this.$t("biz_item"),
        },
        {
          dataField: "BIZ_GRP",
          caption: this.$t("biz_group"),
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("descriptionn"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use"),
          dataType: "checkbox",
        },
        {
          dataField: "ST_DATE",
          caption: this.$t("st_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "END_DATE",
          caption: this.$t("end_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
      ];

      this.headerList.grdLocation = 
      [
        {
          dataField: "LOC_NM",
          caption: this.$t("loc_name"),
        },
        {
          dataField: "LOC_LNM",
          caption: this.$t("loc_lname"),
        },
        {
          dataField: "LOC_FNM",
          caption: this.$t("loc_fname"),
        },
        {
          dataField: "CHARGER_NM",
          caption: this.$t("charger_name"),
        },
        {
          dataField: "SALEORDERLOC_YN",
          caption: this.$t("saleorderloc"),
          dataType: "checkbox",
        },
        {
          dataField: "DILIVERYLOC_YN",
          caption: this.$t("diliveryloc"),
          dataType: "checkbox",
        },
        {
          dataField: "COLLECTIONLOC_YN",
          caption: this.$t("collectionloc"),
          dataType: "checkbox",
        },
        {
          dataField: "ZIP_CODE",
          caption: this.$t("zip_code"),
        },
        {
          dataField: "ADDR1",
          caption: this.$t("address1"),
        },
        {
          dataField: "ADDR2",
          caption: this.$t("address2"),
        },
        {
          dataField: "ADDR3",
          caption: this.$t("address3"),
        },
        {
          dataField: "PHONE_NO",
          caption: this.$t("phone_no"),
        },
        {
          dataField: "FAX_NO",
          caption: this.$t("fax_no"),
        },
        {
          dataField: "EMAIL",
          caption: this.$t("email"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use"),
          dataType: "checkbox",
        },
        {
          dataField: "TRFR_DATE",
          caption: this.$t("start_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "TRTO_DATE",
          caption: this.$t("to_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
        },
      ];
    },

    async initDataList(){
      const commoncode = await this._getCommonCode2(["CODC0010", "CODC0160", "CODC0040", "ACAB0110", "ACCR0270", "ACCR0280", "ACCR0290", "ACCR0245", "COCI0150", "ACCR0020", "ACCR0140", "ACCR0110"], this.user.TCO_COMPANY_PK);
      this.dataSearchList.typeList = [{CODE: "Y", NAME: this.$t("dom")}, {CODE: "N", NAME: this.$t("exp")}];
      this.dataMasterList.partnerTypeList = commoncode[0];//CODC0010
      this.dataMasterList.voucherTypeList = commoncode[1];//CODC0160
      this.dataMasterList.companySizeList = commoncode[2];//CODC0040
      this.dataMasterList.transCurrencyList = commoncode[3];//ACAB0110
      this.dataMasterList.invoiceTermsList = commoncode[4];//ACCR0270
      this.dataMasterList.invoiceScheduleList = commoncode[5];//ACCR0280
      this.dataMasterList.invoiceGroupingList = commoncode[6];//ACCR0290
      this.dataMasterList.deliveryTermsList = commoncode[7];//ACCR0245
      this.dataMasterList.custTradeTypeList = commoncode[8];//COCI0150
      this.dataMasterList.venTradeTypeList = commoncode[8];//COCI0150
      this.dataMasterList.custPaymentTermsList = commoncode[9];//ACCR0020
      this.dataMasterList.venPaymentTermsList = commoncode[9];//ACCR0020
      this.dataMasterList.custPaymentFormList = commoncode[10];//ACCR0140
      this.dataMasterList.vendorPaymentFormList = commoncode[10];//ACCR0140
      this.dataMasterList.saleDefaultTaxList = commoncode[11];//ACCR0110
      this.dataMasterList.purDefaultTaxList = commoncode[11];//ACCR0110
      this.dataMasterList.companyList = await this._getCompany();
      this.dataMasterList.nationList = await this._getDataList("SP_LST_SH00040_NOCACHE", ["NATION"]);
    },

    async initModel(){
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.PARENT_PK = null;
      this.modelMaster.PARTNER_COM = null;
      this.modelMaster.TCO_COMPANY_PK = null;
      this.modelMaster.PARTNER_ID = null;
      this.modelMaster.PARTNER_NAME = null;
      this.modelMaster.PARTNER_LNAME = null;
      this.modelMaster.PARTNER_FNAME = null;
      this.modelMaster.PARTNER_TYPE_2 = null;
      this.modelMaster.TAX_CODE = null;
      this.modelMaster.ADDR1 = null;
      this.modelMaster.ADDR2 = null;
      this.modelMaster.ADDR3 = null;
      this.modelMaster.PHONE_NO = null;
      this.modelMaster.EMAIL_ADDRESS = null;
      this.modelMaster.FAX_NO = null;
      this.modelMaster.WEB_SITE = null;
      this.modelMaster.CUST_YN = "N";
      this.modelMaster.CUST_ACTIVE_YN = "N";
      this.modelMaster.INVOICE_TERMS = null;
      this.modelMaster.INVOICE_SCHEDULE = null;
      this.modelMaster.INVOICE_GROUPING = null;
      this.modelMaster.DELIVERY_TERMS = null;
      this.modelMaster.CUST_TRADE_TYPE = null;
      this.modelMaster.CUST_PAYMENT_FORM = null;
      this.modelMaster.CUST_PAYMENT_TEMRS = null;
      this.modelMaster.SALE_PRESENTATIVE = null;
      this.modelMaster.CREDIT_LIMIT = null;
      this.modelMaster.CREDIT_USED = null;
      this.modelMaster.CUST_BANK_ACCOUNT = null;
      this.modelMaster.SALE_DEFAULT_TAX = null;
      this.modelMaster.VEN_YN = "N";
      this.modelMaster.VEN_ACTIVE_YN = "N";
      this.modelMaster.VEN_PAYMENT_FORM = null;
      this.modelMaster.VEN_PAYMENT_TERMS = null;
      this.modelMaster.VEN_BANK_ACCOUNT = null;
      this.modelMaster.PUR_DEFAULT_TAX = null;
      this.modelMaster.VEN_TRADE_TYPE = null;
      this.modelMaster.TRANS_CURRENCY = null;
      this.modelMaster.NATION = null;
      this.modelMaster.ACTIVE_YN = "N";
      this.modelMaster.ANNIVERSARY_DATE = null;
      this.modelMaster.NUMBER_EMPLOYEE = null;
      this.modelMaster.COMPANY_SIZE = null;
      this.modelMaster.COMPANY_CAPITAL = null;
      this.modelMaster.COMPANY_INDUSTY = null;
      this.modelMaster.COMPANY_PRODUCT = null;
      this.modelMaster.TAX_OFFICE = null;
      this.modelMaster.VALID_FROM = null;
      this.modelMaster.VALID_TO = null;
      this.modelMaster.DESCRIPTION = null;
      this.modelMaster.SERIAL_NO = null;
      this.modelMaster.SHORT_NM = null;
      this.modelMaster.FORM_NO = null;
      this.modelMaster.TCO_BPPHOTO_PK = null;
      this.modelMaster.AUTO_YN = "N";
      this.modelMaster.VOUCHER_TYPE = null;
      this.modelMaster.VEN_SWIFT_NO = null;
      this.modelMaster.CUS_SWIFT_NO = null;
      this.modelMaster.REPRESENTED_BY = null;
      this.modelMaster.INFO = null;
      this.modelMaster.MEMO = null;
    },

    async report(type) {
      let report = "rpt_SH00040";
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/SH/00/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,
            insertRows: [{
              startRow: 3, proc: "SP_RPT_SH00040_NOCACHE"
            }]
          }]),
          convert: type}
        }), report + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>