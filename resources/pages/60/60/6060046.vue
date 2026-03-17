<template>
<v-container fluid class="pa-0" v-resize="onResize">
      <v-row>
            <!--left panel-->
            <v-col class="px-0" v-show="showLeft" :cols="leftCols">
                  <v-card class="pa-0">
                        <v-container fluid class="pb-0">
                              <v-row dense>
                                    <v-col lg="6" cols="12" class="py-1">
                                          <datePicker :label="$t('fromdate')" :defaultType="'startOfMonth'" @returnValue="fromDate = $event">
                                          </datePicker>
                                    </v-col> 
                                    <v-col lg="6" cols="12" class="py-1">
                                          <datePicker :label="$t('to_date')" @returnValue="toDate = $event">
                                          </datePicker>
                                    </v-col>
                              </v-row>
                              <v-row dense>
                                    <v-col lg="6" cols="12" class="py-1">
                                          <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="lstSlip_StatusS"></v-select>
                                    </v-col>
                                    <v-col lg="6" cols="12" class="py-2">
                                          <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txtVoucher_NoS"></v-text-field>
                                    </v-col>
                              </v-row>
                              <v-row dense>
                                    <v-col lg="6" cols="12" class="py-2">
                                          <v-text-field clearable dense hide-details :label="$t('inv_no')" v-model="txtInv_NoS"></v-text-field>
                                    </v-col>
                                    <v-col lg="6" cols="12" class="py-2">
                                          <v-text-field clearable dense hide-details :label="$t('seq', 'common')" v-model="txtSeqS"></v-text-field>
                                    </v-col>
                              </v-row>
                              <v-row dense>
                                    <v-col lg="3" cols="12" class="py-2">
                                          <v-text-field clearable dense hide-details :label="$t('customer_code', 'common')" v-model="txtCustomer_CDS"></v-text-field>
                                          <v-text-field v-show="false" :label="$t('customer_code', 'common')" v-model="txtCustomer_Pk"></v-text-field>
                                    </v-col>
                                    <v-col lg="7" cols="12" class="py-1">
                                          <v-text-field dense hide-details readonly :label="$t('customer_name')" @dblclick="openPartnerDialogS" v-model="txtCustomer_NMS"></v-text-field>
                                    </v-col>
                                    <v-col lg="2" cols="2" class="py-1">
                                          <v-btn icon tile :color="currentTheme"  @click="search">
                                                <v-icon v-on="on">mdi-magnify</v-icon>
                                          </v-btn>
                                    </v-col>
                              </v-row>
                              <v-row dense>
                                    <v-col lg="6" cols="12" class="py-1">
                                          <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('serial_no')" :items="serialNoListS" v-model="lstSerial_NoS"></v-select>
                                    </v-col>
                                    <v-col lg="6" cols="12" class="py-1">
                                          <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('form_no')" :items="fromNoListS" v-model="lstFrom_NoS"></v-select>
                                    </v-col>
                              </v-row>
                              <!--left table-->
                              <v-row dense align="center" justify="center">
                                    <v-col cols="12">
                                          <v-card tile>
                                                <DxDataGrid ref="gridSearch" :data-source="dxg_gridSearch" :column-auto-width="true" column-resizing-mode="widget" :allow-column-resizing="true" :show-borders="true" :show-row-lines="true" :show-column-lines="true" :hoverStateEnabled="true" :selection="{ mode: 'single' }" :height="limitHeight" :onRowClick="onRowClickLeft">
                                                      <DxColumn data-field="VOUCHERNO" :caption="$t('voucher_no')" :width="150"></DxColumn>
                                                      <DxColumn data-field="SEQ" :caption="$t('seq')" :width="80"></DxColumn>
                                                      <DxColumn data-field="TR_DATE" :caption="$t('trans_date')" :width="150" dataType="date" format="yyyy-MM-dd" alignment="center"></DxColumn>
                                                      <DxColumn data-field="INVOICE_NO" :caption="$t('invoice_no')"></DxColumn>
                                                      <DxColumn data-field="TOT_NET_BK_AMT" :caption="$t('net_bk_amt')" format="###,###,###,###"></DxColumn>
                                                      <DxColumn data-field="TOT_NET_TR_AMT" :caption="$t('vat_tax_amt')" format="###,###,###.##"></DxColumn>
                                                      <DxColumn data-field="TOT_VAT_TR_AMT" :caption="$t('tax_amt')" format="###,###,###.##"></DxColumn>
                                                      <DxColumn data-field="PK" :caption="$t('pk')" :width="0"></DxColumn>
                                                      <DxColumn data-field="PRINTED_YN" :caption="$t('print_yn')" cell-template="printed-yn-template" css-class="cell-align-center"></DxColumn>
                                                      <DxColumn data-field="INVOICE_TYPE" :caption="$t('invoice_type')" css-class="cell-align-center"></DxColumn>
                                                      <DxColumn data-field="EI_STATUS" :caption="$t('ei_status')" css-class="cell-align-center"></DxColumn>
                                                      <DxColumn data-field="TR_STATUS" :caption="$t('tr_status')" css-class="cell-align-center"></DxColumn>
                                                      <template #printed-yn-template="{ data }">
                                                            <input type="checkbox" :checked="data.value === 'Y' ? true : false" @change="valueChanged($event.target.checked, data.column.dataField, data.rowIndex)" />
                                                      </template>
                                                </DxDataGrid>
                                          </v-card>
                                    </v-col>
                              </v-row>
                        </v-container>
                  </v-card>
            </v-col>
            <!--right panel-->
            <v-col class="px-0" :cols="rightCols">
                  <v-card class="pa-0">
                        <v-form lazy-validation ref="entryForm" v-model="formIsValid">
                              <v-container fluid>
                                    <v-row dense>
                                          <v-col lg="1" cols="12" class="text-right">
                                                <!-- Tongle -->
                                                <div class="d-flex">
                                                      <v-btn icon tile :color="currentTheme"  @click="toggleLeft">
                                                            <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
                                                            <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
                                                      </v-btn>
                                                </div>
                                          </v-col>
                                          <v-col lg="11" cols="12" class="text-right">
                                                <!-- Confirm -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon tile :disabled="btnConfirm" :color="currentTheme" @click="onConfirmM" v-on="on">
                                                                  <v-icon>mdi-check-circle</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t("confirm", "common") }}</span>
                                                </v-tooltip>
                                                <!-- Cancel -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon tile :disabled="btnCancel" :color="currentTheme" @click="onCancel" v-on="on">
                                                                  <v-icon>mdi-cancel</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t("cancel", "common") }}</span>
                                                </v-tooltip>
                                                <!-- Replace -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon tile :disabled="btnReplace" :color="currentTheme" @click="onReplicate" v-on="on">
                                                                  <v-icon>mdi-content-duplicate</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t("replicate", "common") }}</span>
                                                </v-tooltip>
                                                <!-- Add -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon tile color="success" @click="addNewMaster" :disabled="btnAddMaster">
                                                                  <v-icon v-on="on">mdi-plus-thick</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t('add', 'common') }}</span>
                                                </v-tooltip>
                                                <!-- Save -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon tile :color="currentTheme" @click="saveMaster" :disabled="btnSaveMaster">
                                                                  <v-icon v-on="on">mdi-content-save</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t('save', 'common') }}</span>
                                                </v-tooltip>
                                                <!-- Delete -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon tile color="error" @click="openDeleteDialog" :disabled="btnDeleteMaster">
                                                                  <v-icon v-on="on">mdi-delete</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t('delete', 'common') }}</span>
                                                </v-tooltip>
                                                <!-- Report -->
                                                <v-tooltip bottom>
                                                      <template v-slot:activator="{ on }">
                                                            <v-btn icon v-show="true" tile @click="exportReport" :color="currentTheme" :disabled="!btnPrint">
                                                                  <v-icon v-on="on">mdi-file-excel</v-icon>
                                                            </v-btn>
                                                      </template>
                                                      <span>{{ $t('report', 'common') }}</span>
                                                </v-tooltip>
                                          </v-col>
                                    </v-row>
                                    <!-- row 1  -->
                                    <v-row dense>
                                          <v-col lg="2" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="mstData.TCO_COMPANY_PK" @change="OnChangeCompany"></v-select>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-1">
                                                <datePicker :label="$t('trans_date')"
                                                 @returnValue="mstData.TR_DATE = $event"
                                                 :rules="validationRule.require"
                                                 :inputValue="mstData.TR_DATE"
                                                 >
                                                </datePicker>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="mstData.VOUCHER_TYPE"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="CODE" :label="$t('origin')" :items="originList" v-model="mstData.TR_TYPE_S"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <datePicker :label="$t('invoicedate')" 
                                                @returnValue="mstData.INVOICE_DATE = $event"
                                                :rules="validationRule.require"  
                                                :inputValue="mstData.INVOICE_DATE"  
                                                >
                                                </datePicker>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-checkbox dense hide-details class="my-1" :label="$t('auto')" true-value="Y" false-value="N" v-model="mstData.AUTO_YN" @change="onChangeAuto"></v-checkbox>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details validate-on-blur :label="$t('voucher_no')" v-model="mstData.VOUCHERNO"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('type_invoice')" :items="typeInvoiceList" v-model="mstData.INVOICE_FORM_SYMBOL" @change="onChangeTypeInvoice"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                          </v-col>
                                    </v-row>
                                    <!-- row 2  -->
                                    <v-row dense>
                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details v-model="mstData.CONSIGNOR_PK" v-show="false"></v-text-field>
                                                <v-text-field clearable dense hide-details readonly :label="$t('ar_code')" @dblclick="openPartnerDialog" v-model="mstData.CONSIGNOR_CD"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="mstData.TCO_BUSPLACE_PK"></v-select>
                                          </v-col>

                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="mstData.TR_STATUS"></v-select>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('seq')" v-model="mstData.SEQ"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="CODE" :label="$t('trans_ccy')" :items="bookCcyList" v-model="mstData.TR_CCY" @change="onChangRate"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('trans_ccy_name')" v-model="mstData.TR_RATE"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-1">
                                          </v-col>
                                    </v-row>
                                    <!-- row 3  -->
                                    <v-row dense>
                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field v-model="mstData.IMPORTER_PK" v-show="false"></v-text-field>
                                                <v-text-field clearable dense hide-details readonly :label="$t('importer_cd')" @dblclick="openPartnerDialog" v-model="mstData.IMPORTER_CD"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('form_no')" :items="fromNoList" v-model="mstData.FORM_NO"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('serial_no')" :items="serialNoList" v-model="mstData.SERIAL_NO"></v-select>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('invoice_no')" v-model="mstData.INVOICE_NO"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('vat_tax')" :items="vatTaxList" v-model="mstData.VAT_RATE"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field v-model="mstData.TAC_ABACCTCODE_PK" v-show="false"></v-text-field>
                                                <v-text-field clearable dense hide-details readonly :label="$t('account_cd')" @dblclick="openAccountDialog" v-model="mstData.AC_CD"></v-text-field>
                                          </v-col>

                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field dense hide-details readonly :label="$t('account_nm')" v-model="mstData.AC_NM"> </v-text-field>
                                          </v-col>
                                    </v-row>
                                    <v-row dense>
                                          <!-- row 4  -->
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field v-model="mstData.TRANS_TYPE_PK" v-show="false"></v-text-field>
                                                <v-text-field clearable dense hide-details :label="$t('trans_type_cd')" @dblclick="openTransactionTypeDialog" v-model="mstData.TR_TYPE"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field dense hide-details readonly :label="$t('trans_type_nm')" v-model="mstData.TR_TPNM">
                                                </v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('bank_account')" v-model="mstData.BANK_ACCOUNT"></v-text-field>
                                          </v-col>

                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('desc_ar')" v-model="mstData.REMARK"></v-text-field>
                                          </v-col>
                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('local_desc_ar')" v-model="mstData.REMARK2"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('report_type')" :items="reportTypeList" v-model="lstReport_Type"></v-select>
                                          </v-col>
                                    </v-row>
                                    <v-row dense v-show="true" >
                                          <!-- row 5  -->
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('net_amount')" v-model="mstData.TOT_NET_TR_AMT"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('book_amount')" v-model="mstData.TOT_NET_BK_AMT"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('vat_net')" v-model="mstData.TOT_VAT_TR_AMT"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('vat_book')" v-model="mstData.TOT_VAT_BK_AMT"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('total_net_amount')" v-model="mstData.TOTAL_TR"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('total_book_amount')" v-model="mstData.TOTAL_BK"></v-text-field>
                                          </v-col>
                                    </v-row>

                                    <v-row>
                                          <v-col cols="12">
                                                <v-card class="px-2"  :label="$t('serialno_ref')" background="run de#3035EE" >
                                                      <v-row class="pt-3" >  
                                                            <v-col lg="2" cols="12" class="py-2">
                                                                 <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('adjust_type')" :items="adjustType" v-model="mstData.ADJUST_TYPE" @change="onChangeAdjustType"></v-select>
                                                            </v-col>
                                                            <v-col lg="1" cols="12" class="py-2">
                                                                  <v-text-field clearable dense hide-details :label="$t('invno_ref_no')" v-model="mstData.INVOICE_NO_REF"  @dblclick="openEInvoiceDialog"></v-text-field>
                                                            </v-col>
                                                            <v-col lg="1" cols="12" class="py-2">
                                                                  <v-text-field clearable dense hide-details :label="$t('invno_ref_dt')" v-model="mstData.INVOICE_DT_REF"  @dblclick="openEInvoiceDialog"></v-text-field>
                                                            </v-col>
                                                            <v-col lg="1" cols="12" class="py-2">
                                                                  <v-text-field clearable dense hide-details :label="$t('serialno_ref')" v-model="mstData.SERIAL_NO_REF" @dblclick="openEInvoiceDialog"></v-text-field>
                                                            </v-col>
                                                            <v-col lg="1" cols="12" class="py-2">
                                                                  <v-text-field clearable dense hide-details :label="$t('form_no_ref')" v-model="mstData.FORM_NO_REF" @dblclick="openEInvoiceDialog"></v-text-field>
                                                                  <v-text-field clearable dense hide-details :label="$t('invoice_pk_ref')" v-model="mstData.INVOICE_PK_REF" v-show="false"></v-text-field>
                                                            </v-col>
                                                            <v-col lg="6" cols="12" class="py-2">
                                                                  <v-textarea 
                                                                        :height="10"          
                                                                        filled
                                                                        :label="$t('adjust_info')"
                                                                        auto-grow
                                                                        v-model="mstData.ADJUST_INFO"
                                                                  ></v-textarea>
                                                            </v-col>
                                                      </v-row>
                                                </v-card> 
                                          </v-col>
                                    </v-row>

                                    <v-row dense>
                                          <v-col lg="12" cols="12" class="py-1">
                                                <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                                      <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                                                </v-btn>
                                          </v-col>
                                    </v-row>
                                    <v-row justify="start" v-if="showGridMaster">
                                          <!-- row 10  -->
                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field v-model="mstData.COLLECTION_PK" v-show="false"></v-text-field>
                                                <v-text-field clearable dense hide-details :label="$t('ar_collection_cd')" @dblclick="openPartnerDialog" v-model="mstData.COLLECTION_CD"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="CODE" :label="$t('order_ccy')" :items="bookCcyList" v-model="mstData.ORDER_CCY"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('order_ccy_name')" v-model="mstData.ORDER_TRRATE"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('invocie_type')" :items="invoiceTypeList" v-model="mstData.INVOICE_TYPE"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <datePicker :label="$t('declaredate')"
                                                 @returnValue="mstData.DECLARE_DT = $event"
                                                 :rules="validationRule.require"
                                                 :inputValue="mstData.DECLARE_DT"
                                                 >
                                                </datePicker>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('declaration_no')" v-model="mstData.DECLARE_NO"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('ei_status')" :items="eiStatusList" v-model="mstData.EI_STATUS"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('tax_code')" v-model="mstData.TAX_CODE"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('duration')" v-model="mstData.DURATION"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <datePicker :label="$t('duedate')" @returnValue="mstData.DUE_DATE = $event"
                                                :rules="validationRule.require"
                                                 :inputValue="mstData.DUE_DATE"
                                                >
                                                </datePicker>
                                          </v-col>

                                          <!-- row 11  -->
                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field v-model="mstData.CUSTOMER_OFF_PK" v-show="false"></v-text-field>
                                                <v-text-field clearable dense hide-details :label="$t('customer_off_cd')" @dblclick="openPartnerDialog" v-model="mstData.CUSTOMER_OFF_CD"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-1">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="CODE" :label="$t('vat_ccy')" :items="bookCcyList" v-model="mstData.VAT_CCY"></v-select>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('book_ccy_name')" v-model="mstData.BK_RATE"></v-text-field>
                                          </v-col>
                                          
                                           <v-col lg="1" cols="12" class="py-1">
                                                <v-checkbox dense hide-details class="my-1" :label="$t('sample')" true-value="Y" false-value="N" v-model="mstData.SAMPLE_YN"></v-checkbox>
                                          </v-col>
                                          <v-col lg="3" cols="12" class="py-2">
                                                <v-text-field v-model="txtContract_PK" v-show="false"></v-text-field>
                                                <v-text-field dense hide-details readonly :label="$t('contract')" @dblclick="openPartnerDialog" v-model="mstData.CONTRACT_NO"></v-text-field>
                                          </v-col>
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('recv_person')" v-model="mstData.RECV_PERSON"></v-text-field>
                                          </v-col>
                                          <v-col lg="1" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('enclose')" v-model="mstData.ENCLOSE"></v-text-field>
                                          </v-col>

                                          <!-- row 12  -->
                                          <v-col lg="2" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('buyer')" v-model="mstData.BUYER_NAME"></v-text-field>
                                          </v-col>
                                          <v-col lg="4" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('address_buyer')" v-model="mstData.BUYER_ADDR1"></v-text-field>
                                          </v-col>
                                          <v-col lg="4" cols="12" class="py-2">
                                                <v-text-field clearable dense hide-details :label="$t('address')" v-model="mstData.ADDR1"></v-text-field>
                                                <v-text-field v-model="mstData.ADDR2" v-show="false"></v-text-field>
                                                <v-text-field v-model="mstData.ADDR3" v-show="false"></v-text-field>
                                          </v-col>
                                          <v-col  lg="2" cols="12" class="py-2">
                                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('invoice_desc')" :items="invoiceDescList" v-model="mstData.INVOICE_DESC"></v-select>
                                                <v-text-field v-model="mstData.INVOICE_DESC2" v-show="false"></v-text-field>
                                          </v-col>
                                          
                                    </v-row>
                                    <!-- Tabs & Tab Contents -->
                                    <v-row align="center" justify="center">
                                          <v-col cols="12" class="py-0">
                                                <v-tabs v-model="tabAR" background-color="primary" dark>
                                                      <v-tab v-for="item in itemsTab" :key="item.tab">
                                                            {{ item.tab }}
                                                      </v-tab>
                                                </v-tabs>
                                                <v-tabs-items v-model="tabAR" class="mb-2" height="35" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly">
                                                      <v-tab-item v-for="item in itemsTab" :key="item.tab">
                                                            <component :refe="tabAR" :paras="paras" v-bind:is="item.content" @retunData="returnData($event)"></component>
                                                      </v-tab-item>
                                                </v-tabs-items>
                                          </v-col>
                                    </v-row>
                              </v-container>
                        </v-form>
                  </v-card>
            </v-col>
      </v-row>
      <v-text-field v-show="false" v-model="txtCause_Cancel"></v-text-field>
      <v-text-field v-show="false" v-model="mstData.TAC_ABPL_PK"></v-text-field>
      <v-text-field v-show="false" v-model="mstData.TCO_BSUSER_PK"></v-text-field>
      <v-text-field v-show="false" v-model="mstData.TEI_CUSTOMER_PK"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_CR_CD"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_CR_PK"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_CR_NM"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_DR_CD"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_DR_PK"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_DR_NM"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_VAT_CD"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_VAT_PK"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANS_VAT_NM"></v-text-field>
      <v-text-field v-show="false" v-model="txtVAT_CALC"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANSTP_COST_CD"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANSTP_AR_NM_COST"></v-text-field>
      <v-text-field v-show="false" v-model="txtTRANSTP_AR_PK_COST"></v-text-field>
      <v-text-field v-show="false" v-model="txtSAMPLE_ACC_PK"></v-text-field>
      <v-text-field v-show="false" v-model="txtSAMPLE_ACC_CD"></v-text-field>
      <v-text-field v-show="false" v-model="txtSAMPLE_ACC_NM"></v-text-field>
      <v-text-field v-model="mstData.EI_REMARK" v-show="false"></v-text-field>
      <v-text-field v-model="mstData.TCO_DEPT_PK" v-show="false"></v-text-field>
      <cause-cancel-dialog ref="causeCancelDialog" @onConfirm="cancelPro"></cause-cancel-dialog>
      <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
      <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
      <partners-dialog ref="partnersDialog" @callBackData="mappingPartners"></partners-dialog>
      <bussiness-partner-dialog ref="bussinessPartnerDialog" @callBackData="mappingPartner"></bussiness-partner-dialog>
      <delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog>
      <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
      <v-text-field v-show="false" v-model="mstData.PK"></v-text-field>
      <v-text-field v-show="false" v-model="txtPK_REF"></v-text-field>
      <e-invoice-ref-dialog ref="eInvoiceRefDialog" :partnerPK="mstData.CONSIGNOR_PK" :partnerCD="mstData.CONSIGNOR_CD"  @returnEInvoiceRef="returnEInvoiceRef"></e-invoice-ref-dialog>
</v-container>
</template>

<script>
import moment from "moment"
import DataGridView from "@/components/control/DataGridView";
const findValueDeep = require('deepdash/findValueDeep');
export default {
      layout: 'default',
      middleware: 'user',
      components: {
            DataGridView,
            eInvoiceRefDialog: ()       => import("@/components/dialog/EInvoiceRefDialog"),
            bussinessPartnerDialog: ()  => import("@/components/dialog/BussinessPartnerDialog"),
            transactionTypeDialog: ()   => import("@/components/dialog/TransactionTypeDialog"),
            causeCancelDialog: ()       => import("@/components/dialog/CauseCancelDialog"),
            accountDialog: ()           => import("@/components/dialog/AccountEiDialog"),
            partnersDialog: ()          => import("@/components/dialog/PartnerEiDialog"),
            partnerDialog: ()           => import("@/components/dialog/PartnerEiDialog"),
            DeleteDialog: ()            => import("@/components/dialog/DeleteDialog"),
            datePicker: ()              => import("@/components/control/DatePicker"),
            tabControlItem: ()          => import("@/components/part/60/60/6060046_controlitem"),
            tabItemInfo: ()             => import("@/components/part/60/60/6060046_itemInfo"),
            tabTaxCalcution: ()         => import("@/components/part/60/60/6060046_taxCalcution"),
            tabCosting: ()              => import("@/components/part/60/60/6060046_costing"),
            tabPL: ()                   => import("@/components/part/60/60/6060046_pl")

      },

      data: () => ({
            itemsTab: [{
                        tab: 'Control Item',
                        content: 'tabControlItem'
                  },
                  {
                        tab: 'Item Info',
                        content: 'tabItemInfo'
                  },
                  {
                        tab: 'Tax Calculation',
                        content: 'tabTaxCalcution'
                  },
                 /* {
                        tab: 'Costing',
                        content: 'tabCosting'
                  },*/
                  {
                        tab: 'PL',
                        content: 'tabPL'
                  }
            ],
            myIcon: 'mdi-arrow-down-bold-box-outline',
            typeInvoiceList: [],
            showGridMaster: false,
            chkactive: '',
            leftCols: 0,
            topRows: 0,
            ctlCols: 0,
            showTop: false,
            showLeft: false,
            showCtl: false,
            btnSaveMaster: false,
            btnDeleteMaster: false,
            btnConfirm: true,
            btnCancel: true,
            btnReplace: true,
            btnAddMaster: false,
            btnPrint: true,
            drawer: null,
            txtTRANS_CR_CD: '',
            txtTRANS_CR_PK: '',
            txtTRANS_CR_NM: '',
            txtTRANS_DR_CD: '',
            txtTRANS_DR_PK: '',
            txtTRANS_DR_NM: '',
            txtTRANS_VAT_CD: '',
            txtTRANS_VAT_PK: '',
            txtTRANS_VAT_NM: '',
            txtVAT_CALC: '',
            txtTRANSTP_COST_CD: '',
            txtTRANSTP_AR_NM_COST: '',
            txtTRANSTP_AR_PK_COST: '',
            txtSAMPLE_ACC_PK: '',
            txtSAMPLE_ACC_CD: '',
            txtSAMPLE_ACC_NM: '',
            tab: null,
            tabSub: '',
            from_menu: false,
            on: '',
            tabAR: undefined,
            dxg_gridSearch: [],
            txtCrca_Pk: '',
            txtCustomer_Pk: '',
            txtExchange_Rate: '',
            selectedTab: undefined,
            companyList: [],
            invoiceTypeList: [],
            invoiceDescList: [],
            eiStatusList: [],
            bizPlaceList: [],
            slipStatusListS: [],
            lstSlip_StatusS: '',
            originList: [],
            lstOrigin: '',
            slipStatusList: [],
            vatTaxList: [],
            vatCcyList: [],
            voucherTypeList: [],
            txtVoucher_Type: '',
            txtVoucher_NoS: '',
            txtInv_NoS: '',
            txtSeqS: '',
            txtCustomer_CDS: '',
            txtCustomer_NMS: '',
            bookCcyList: [],
            lstReport_Type: '',
            reportTypeList: [],
            serialNoListS: [],
            lstSerial_NoS: '',
            serialNoList: [],
            transCcyList: [],
            orderCcyList: [],
            selectedBookCcy: '',
            treeList: [],
            activeNodes: [],
            txtEnclose: '',
            txtCause_Cancel: '',
            upperBizCenterCode: '',
            bizCenterPK: '',
            bizCenterP_PK: '',
            bizCenterCode: '',
            active: 'Y',
            declareDateMenu: false,
            transDateMenu: false,
            transDate: '',
            fromDateMenu: false,
            fromDate: '',
            toDateMenu: false,
            toDate: '',
            confirmDateMenu: false,
            confirmDate: '',
            dueDateMenu: false,
            description: '',
            companyGroupList: [],
            companyGroup: '',
            selectedItemKeysMaster: [],
            formIsValid: undefined,
            searchData: {
                  value: "",
                  type: ""
            },
            actionType: '',
            deleteProps: {},
            txtAR_PK: '',
            txtAR_Code: '',
            txtAR_Name: '',
            invoiceDateMenu: false,
            invoiceDate: '',
            fromNoListS: [],
            lstFrom_NoS: '',
            fromNoList: [],
            txtContract_PK: '',
            txtSlip_Status: '',
            gridSearch: [],
            paras_vat: '',
            paras_remark: '',
            paras_remark2: '',
            mstData: null,
            mstPara: [],
            paras: '',
            adjustType:[],
            txtPK_REF:''
      }),

      created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.getListCodes();
            this.initMasterData();
            //this.getCompanyList();
            this.getGetRate();
            this.initPara();
           
      },

      computed: {

            user() {
                  return this.$store.getters["auth/user"]
            },

            limitHeight() {
                  return this.windowHeight - 220; // return this.windowHeight - 290;
            },

            limitHeight_S() {
                  return this.windowHeight - 120
            },

            dtlGridCols() {
                  return 12 - this.ctlCols;
            },
            rightCols() {
                  return 12 - this.leftCols;
            },

      },

      watch: {
            selectedCompany(val) {
                  if (val) {
                        this.search()
                  }
            }

      },

      methods: {
            async getListCodes() {
                  const dso_company_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_LIST_COMPANY',
                        para: [this.user.PK]
                  }
                  this.companyList = await this._dsoCall(dso_company_list, 'select', false)
                  this.mstData.TCO_COMPANY_PK = this.companyList[0].PK

                  const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE',
                        para: [this.mstData.TCO_COMPANY_PK]
                  }
                  this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
                  this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK

                 const dso_from_no = {
                        type: 'list',
                        selpro: 'AC_FORM_NO_EI_V2',
                        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.fromNoList = await this._dsoCall(dso_from_no, 'select', false)
                  this.mstData.FORM_NO = this.fromNoList[0].CODE
                  
                  const dso_from_nos = {
                        type: 'list',
                        selpro: 'AC_FORM_NO_EI_ALL_V2',
                        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.fromNoListS = await this._dsoCall(dso_from_nos, 'select', false)
                  this.lstFrom_NoS = 'ALL'
            

                  const dso_serial_no = {
                        type: 'list',
                        selpro: 'AC_SERIAL_NO_EI_V2',
                        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.serialNoList = await this._dsoCall(dso_serial_no, 'select', false)
                  this.mstData.SERIAL_NO = this.serialNoList[0].CODE

          
                  const dso_serial_noS = {
                        type: 'list',
                        selpro: 'AC_SERIAL_NO_EI_ALL_V2',
                        para: [this.mstData.TCO_COMPANY_PK,this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.serialNoListS = await this._dsoCall(dso_serial_noS, 'select', false)
                  this.lstSerial_NoS = 'ALL'

                   const dso_vatrate_list = {
                        type: 'list',
                        selpro: 'AC_GET_VAT_EI',
                        para: [this.selectedCompany, 'ACCR0110']
                  }
                  this.vatTaxList = await this._dsoCall(dso_vatrate_list, 'select', false)
                  this.mstData.VAT_RATE = "10" //this.vatTaxList[0].PK

                  const parentCodes = ["ACBG0010", "ACAB0110", "GFQC0026", "CODC0120","ACBG0130","ACEI0020","ACEI0010","EACAB080","ACBG0181","ACEI0040"]
                  const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
                  if(results.length) {

                  this.slipStatusList     = results[0]  //ACBG0010
                  this.mstData.TR_STATUS  =  '1'//this.slipStatusList[1].CODE
                  
                  this.slipStatusList = results[0]
                  this.slipStatusList.unshift({ CODE: 'ALL', NAME: this.$t('all', 'common') }) 
                  this.lstSlip_StatusS = 'ALL'; 
  
                  this.bookCcyList = results[1] //ACAB0110
                  this.mstData.BK_CCY = this.bookCcyList[0].CODE
                  this.mstData.TR_CCY = this.bookCcyList[0].CODE
                  this.mstData.ORDER_CCY = this.bookCcyList[0].CODE
                  this.mstData.VAT_CCY = this.bookCcyList[0].CODE

                  this.reportTypeList = results[2] //GFQC0026
                  this.lstReport_Type = this.reportTypeList[0].CODE

                  this.originList =  results[3] //CODC0120
                  this.mstData.TR_TYPE_S = 'DO' //this.originList[0].NUM1
            
                  //this.voucherTypeList = results[4] //ACBG0130
                  //this.mstData.VOUCHER_TYPE = 'AR' //this.voucherTypeList[0].CODE

                  this.invoiceTypeList = results[5] //ACEI0020
                  this.mstData.INVOICE_TYPE = '2' //this.invoiceTypeList[0].CODE
            
                  this.eiStatusList = results[6] //ACEI0010
                  this.mstData.EI_STATUS = this.eiStatusList[0].CODE

                  this.invoiceDescList = results[7] //EACAB080
                  this.mstData.INVOICE_DESC = this.invoiceDescList[0].CODE  
         
                  this.typeInvoiceList = results[8] //ACBG0181
                  this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE //  typeInvoiceList:[], lstTypeInvoice:'',
                  
                  this.adjustType = results[9] //ACBG0181
                  this.mstData.ADJUST_TYPE = this.adjustType[0].CODE //  typeInvoiceList:[], lstTypeInvoice:'',
                  }
                  this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                  this.selectedCompany,
                  "ACBG0130",
                  "AR"
                  ]);
                  this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE;
                  await this._getCommonCode('LGCM0120', this.user.TCO_COMPANY_PK);   

                  this.getCommonInit();

                  this.getGetRate();
            },
           
            formatDate(date) {
                  if (!date) {
                        const time = new Date()
                        return moment(time).format(this.curLang.DATE_FORMAT.toUpperCase())
                  }
                  return moment(date).format(this.curLang.DATE_FORMAT.toUpperCase())
            },

            openDeleteDialog() {
                  if (!this.mstData.PK) {
                        return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_node_first', 'common'))
                  }
                  this.$refs.deleteDialog.dialogIsShow = true
                  this.deleteProps = {
                        proc: "AC_UPD_6060046_TAC_CRCA",
                        para: ['d', this.mstData.PK, this.mstData.TCO_COMPANY_PK, '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '','','','','','','',''],
                        arrayName: 'treeList'
                  }
                  this.clearInput();
                  this.buttonStatus();
            },

            openAccountDialog() {
                  this.$refs.accountDialog.dialogIsShow = true;
            },
            openPartnerDialogS() {
                  this.$refs.partnersDialog.dialogIsShow = true;
            },
            openPartnerDialog() {
                if(this.mstData.INVOICE_FORM_SYMBOL !== 'E')
                {
                    this.$refs.partnerDialog.dialogIsShow = true;
                }else
                {
                    this.$refs.bussinessPartnerDialog.dialogIsShow = true;
                }
                  
            },
            mappingAccount(item) {
                  mstData.TAC_ABACCTCODE_PK = item.PK;
                  mstData.AC_CD = item.AC_CD;
                  mstData.AC_NM = item.AC_NM;
            },
            mappingPartners(item) {

                  this.txtCustomer_CDS = item.PARTNER_ID;
                  this.txtCustomer_Pk = item.PK;
                  this.txtCustomer_NMS = item.PARTNER_NAME;
            },
            openTransactionTypeDialog() {
                  this.$refs.transTypeDialog.dialogIsShow = true;
            },
            mappingTransType(item) {
                  if (item) {
                        mstData.TRANS_TYPE_PK = item.trans.PK;
                        mstData.TR_TYPE = item.trans.TR_TYPE;
                        mstData.TR_TPNM = item.trans.TR_TPNM;
                  }
            },
            mappingPartner(value) {
                        this.mstData.CONSIGNOR_PK = value.PK
                        this.mstData.CONSIGNOR_CD = value.PARTNER_ID + "-" + value.PARTNER_NAME
                        this.mstData.CONSIGNOR_NM = value.PARTNER_NAME
                        this.mstData.IMPORTER_PK = value.PK
                        this.mstData.IMPORTER_CD = value.PARTNER_ID + "-" + value.PARTNER_NAME
                        this.mstData.IMPORTER_NM = value.PARTNER_NAME
                        this.mstData.COLLECTION_PK = value.PK
                        this.mstData.COLLECTION_CD = value.PARTNER_ID + "-" + value.PARTNER_NAME
                        this.mstData.COLLECTION_NM = value.PARTNER_NAME
                        this.mstData.CUSTOMER_OFF_PK = value.PK
                        this.mstData.CUSTOMER_OFF_CD = value.PARTNER_ID + "-" + value.PARTNER_NAME
                        this.mstData.CUSTOMER_OFF_NM = value.PARTNER_NAME
                        this.mstData.TAX_CODE = value.TAX_CODE
                        this.mstData.ADDR1 = value.ADDR1
                        this.mstData.ADDR2 = value.ADDR2
                        this.mstData.ADDR3 = value.ADDR3
                        this.mstData.TEI_CUSTOMER_PK = value.TEI_CUSTOMER_PK
            },

            handleReturnData(data) {
                  this.upperBizCenterCode = data.CODE;
                  this.selectedItem.P_PK = data.PK;
            },
            removeDeletedItem(deletedItemPK, arrayName) {
                  if (deletedItemPK && arrayName) {
                        findValueDeep(
                              this[arrayName],
                              (value, index, parent) => {
                                    if (value && value.PK === deletedItemPK) {
                                          if (parent.children) {
                                                parent.children.splice(index, 1)
                                          } else {
                                                parent.splice(index, 1);
                                          }
                                    }
                              }, {
                                    childrenPath: 'children'
                              }
                        )
                        // this.initBlank();
                  }
            },

            getSearchParas(p_Crca_Pk, p_Vat_Tax, p_Desc_AR, p_Local_Desc_AR, p_Account_Pk, p_Account_CD, p_Account_NM, p_tran_cr_pk, p_tran_cr_cd, p_tran_cr_nm, p_trans_rate, p_bk_rate, p_Trans_Ccy, p_Status, p_EiStatus, p_Invoice_Type,p_Tco_Company) {
                  let paras = [p_Crca_Pk, p_Vat_Tax, p_Desc_AR, p_Local_Desc_AR, p_Account_Pk, p_Account_CD, p_Account_NM, p_tran_cr_pk, p_tran_cr_cd, p_tran_cr_nm, p_trans_rate, p_bk_rate, p_Trans_Ccy, p_Status, p_EiStatus, p_Invoice_Type,p_Tco_Company];
                  return paras ;

            },
            search() {
                  this.searchDataGrid();
            },
            onRowClickLeft(row) {
                  this.searchMaster(row.data.PK);
            },
            addNewMaster() {
                  this.actionType = "i";
                  this.clearInput();
                  this.getListCodes();
                  this.buttonStatus();
                  this.btnConfirm = true;
                  this.paras = this.getSearchParas('', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '','');
            },
            initPara() {
                  this.mstPara = [
                        "_rowstatus",
                        "PK",
                        "TCO_COMPANY_PK",
                        "TR_TYPE_S",
                        "VOUCHER_TYPE",
                        "AUTO_YN",
                        "VOUCHERNO",
                        "TR_DATE",
                        "TR_STATUS",
                        "TCO_BSUSER_PK",
                        "CONSIGNOR_PK",
                        "IMPORTER_PK",
                        "COLLECTION_PK",
                        "CUSTOMER_PK",
                        "BK_RATE",
                        "TR_CCY",
                        "TR_RATE",
                        "TAC_ABACCTCODE_PK",
                        "SERIAL_NO",
                        "INVOICE_NO",
                        "DECLARE_DT",
                        "DECLARE_NO",
                        "DUE_DATE",
                        "REMARK",
                        "REMARK2",
                        "TRANS_TYPE_PK", //  TRANS_TYPE_PK  TAC_ABTRTYPE_PK
                        "TCO_DEPT_PK ",
                        "CONTRACT_NO",
                        "INVOICE_DATE",
                        "RECV_PERSON",
                        "SEQ",
                        "ORDER_CCY",
                        "ORDER_TRRATE",
                        "TCO_BUSPLACE_PK",
                        "FORM_NO",
                        "VAT_RATE ",
                        "TAC_ABPL_PK ",
                        "SAMPLE_YN",
                        "REMARK",
                        "INVOICE_TYPE",
                        "TAX_CODE",
                        "ADDR1",
                        "ADDR2",
                        "ADDR3",
                        "EI_STATUS",
                        "INVOICE_DESC",
                        "INVOICE_DESC_2",
                        "TEI_CUSTOMER_PK",
                        "BUYER_NAME",
                        "BUYER_ADDR1",
                        "VAT_CCY",
                        "BK_CCY",
                        "INVOICE_FORM_SYMBOL",
                        "INVOICE_NO_REF",
                        "INVOICE_DT_REF",
                        "ADJUST_TYPE",
                        "SERIAL_NO_REF",
                        "FORM_NO_REF",
                        "ADJUST_INFO",
                        "INVOICE_PK_REF"
                  ];
            },
            initMasterData() {
                  this.mstData = {
                        _rowstatus: "i",
                        PK: "",
                        TCO_COMPANY_PK: "",
                        TR_DATE: new Date().toISOString().substr(0, 10),
                        TR_TYPE_S: "",
                        INVOICE_DATE: new Date().toISOString().substr(0, 10),
                        CONSIGNOR_PK: "",
                        CONSIGNOR_CD: "",
                        CONSIGNOR_NM: "",
                        IMPORTER_PK: "",
                        IMPORTER_CD: "",
                        IMPORTER_NM: "",
                        COLLECTION_PK: "",
                        COLLECTION_CD: "",
                        COLLECTION_NM: "",
                        VOUCHER_TYPE: "",
                        SEQ: "",
                        FORM_NO: "",
                        VOUCHERNO: "",
                        BUYER_NAME: "",
                        SERIAL_NO: "",
                        TR_STATUS: "",
                        BUYER_ADDR1: "",
                        INVOICE_NO: "",
                        TRANS_TYPE_PK: "",
                        TR_TYPE: "",
                        TR_TPNM: "",
                        ADDR1: "",
                        ADDR2: "",
                        ADDR3: "",
                        VAT_RATE: "",
                        TAC_ABACCTCODE_PK: "",
                        AC_CD: "",
                        AC_NM: "",
                        TAX_CODE: "",
                        BANK_ACCOUNT: "",
                        EI_STATUS: "",
                        REMARK: "",
                        TR_CCY: "",
                        TR_RATE: "",
                        INVOICE_DESC: "",
                        INVOICE_DESC_2: "",
                        TOT_NET_TR_AMT: "",
                        TOT_NET_BK_AMT: "",
                        TOT_VAT_TR_AMT: "",
                        TOT_VAT_BK_AMT: "",
                        TOTAL_TR: "",
                        TOTAL_BK: "",
                        ORDER_CCY: "",
                        ORDER_TRRATE: "",
                        INVOICE_TYPE: "",
                        DECLARE_DT: new Date().toISOString().substr(0, 10),
                        DECLARE_NO: "",
                        CUSTOMER_PK: "",
                        CUSTOMER_OFF_CD: "",
                        CUSTOMER_OFF_NM: "",
                        DUE_DATE: "",
                        CONTRACT_NO: "",
                        AUTO_YN: "Y",
                        SAMPLE_YN: "N",
                        RECV_PERSON: "",
                        ENCLOSE: "",
                        BK_CCY: "",
                        BK_RATE: "",
                        VAT_CCY: "",
                        TEI_CUSTOMER_PK: "",
                        TCO_BUSPLACE_PK: "",
                        TCO_BSUSER_PK: "",
                        TAC_ABPL_PK: "",
                        TCO_DEPT_PK: "",
                        REMARK2: "",
                        INVOICE_FORM_SYMBOL: "",
                        INVOICE_NO_REF:"",
                        INVOICE_DT_REF:"",
                        ADJUST_TYPE:"",
                        SERIAL_NO_REF:"",
                        FORM_NO_REF:"",
                        ADJUST_INFO:"",
                        INVOICE_PK_REF:""
                  };
            },
            buttonStatus() {
                  if (this.mstData.TR_STATUS === '1') {
                        this.btnAddMaster = false;
                        this.btnSaveMaster = false;
                        this.btnDeleteMaster = false;
                        if (this.mstData.INVOICE_FORM_SYMBOL === "E") {
                              this.btnConfirm = true;

                        } else {
                              this.btnConfirm = false;

                        }
                        this.btnCancel = true;
                        this.btnReplace = true;
                        this.btnPrint = true;

                  } else if (this.mstData.TR_STATUS === '2') {
                        this.btnAddMaster = false;
                        this.btnSaveMaster = true;
                        this.btnDeleteMaster = true;
                        this.btnConfirm = true;
                        this.btnCancel = false;
                        this.btnReplace = true;
                        this.btnPrint = true;

                  } else if (this.mstData.TR_STATUS === '0') {
                        this.btnAddMaster = false;
                        this.btnSaveMaster = true;
                        this.btnDeleteMaster = true;
                        this.btnConfirm = true;
                        this.btnCancel = true;
                        this.btnReplace = true;
                        this.btnPrint = false;

                  } else if (this.mstData.TR_STATUS === '3') {
                        this.btnAddMaster = false;
                        this.btnSaveMaster = true;
                        this.btnDeleteMaster = true;
                        this.btnConfirm = true;
                        this.btnCancel = true;
                        this.btnReplace = false;
                        this.btnPrint = true;

                  } else if (this.mstData.TR_STATUS === '9') {
                        this.btnAddMaster = false;
                        this.btnSaveMaster = true;
                        this.btnDeleteMaster = true;
                        if (this.mstData.EI_STATUS === "1") {

                              this.btnConfirm = false;
                        } else {

                              this.btnConfirm = true;
                        }
                        this.btnCancel = true;
                        this.btnReplace = true;
                        this.btnPrint = false;

                  }
            },
            validateData(iCase) {
                  switch (iCase) {
                        case 'Master':

                              if (this.mstData.AUTO_YN == "N" && !this.mstData.VOUCHERNO) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_voucher_no"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.CONSIGNOR_PK == '' || this.mstData.CONSIGNOR_PK == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_consignor_pk"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.BK_RATE == '' || this.mstData.BK_RATE == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_bk_rate"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.TR_CCY == '' || this.mstData.TR_CCY == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_tr_ccy"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.TR_RATE == '' || this.mstData.TR_RATE == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_tr_rate"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.TRANS_TYPE_PK == '' || this.mstData.TRANS_TYPE_PK == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_tr_type_pk"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.REMARK == '' || this.mstData.REMARK == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_remark"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }

                              if (this.mstData.REMARK2 == '' || this.mstData.REMARK2 == null) {
                                    this.showNotification(
                                          "danger",
                                          this.$t("please_input_remark2"),
                                          "",
                                          4000
                                    );
                                    return false;
                              }
                                if(this.mstData.INVOICE_FORM_SYMBOL !== 'E')
                                    {
                                          if (this.mstData.INVOICE_NO == '' || this.mstData.INVOICE_NO == null) {
                                          this.showNotification(
                                                "danger",
                                                this.$t("please_input_invoice"),
                                                "",
                                                4000
                                          );
                                          return false;
                                    }    
                               
                              }
                              return true;
                        break;
                  }
            },
            clearInput() {
                  const time = new Date()
                  this.mstData._rowstatus = "i"
                  this.mstData.PK = ""
                  this.mstData.TR_DATE = moment(String(time)).format('YYYYMMDD')
                  this.mstData.TR_TYPE_S = "DO"
                  this.mstData.INVOICE_DATE = moment(String(time)).format('YYYYMMDD')
                  this.mstData.CONSIGNOR_PK = ""
                  this.mstData.CONSIGNOR_CD = ""
                  this.mstData.CONSIGNOR_NM = ""
                  this.mstData.IMPORTER_PK = ""
                  this.mstData.IMPORTER_CD = ""
                  this.mstData.IMPORTER_NM = ""
                  this.mstData.COLLECTION_PK = ""
                  this.mstData.COLLECTION_CD = ""
                  this.mstData.COLLECTION_NM = ""
                  this.mstData.VOUCHERNO = ""
                  this.mstData.BUYER_NAME = ""
                  this.mstData.SEQ = ""
                  this.mstData.TR_STATUS = "1"
                  this.mstData.BUYER_ADDR1 = ""
                  this.mstData.INVOICE_NO = ""
                  this.mstData.ADDR1 = ""
                  this.mstData.ADDR2 = ""
                  this.mstData.ADDR3 = ""
                  this.mstData.VAT_RATE = "10"
                  this.mstData.TAX_CODE = ""
                  this.mstData.BANK_ACCOUNT = ""
                  this.mstData.EI_STATUS = "0"
                  this.mstData.REMARK = ""
                  //this.mstData.TR_CCY = "VND"
                  this.mstData.TR_RATE = "1" 
                  this.mstData.REMARK2 = ""
                  this.mstData.TOT_NET_TR_AMT = "0"
                  this.mstData.TOT_NET_BK_AMT = "0"
                  this.mstData.TOT_VAT_TR_AMT = "0"
                  this.mstData.TOT_VAT_BK_AMT = "0"
                  this.mstData.TOTAL_TR = "0"
                  this.mstData.TOTAL_BK = "0"
                  //this.mstData.ORDER_CCY = "VND"
                  this.mstData.ORDER_TRRATE = "1"
                  this.mstData.INVOICE_TYPE = "0"
                  this.mstData.DECLARE_DT = moment(String(time)).format('YYYYMMDD')
                  this.mstData.DECLARE_NO = ""
                  this.mstData.CUSTOMER_OFF_PK = ""
                  this.mstData.CUSTOMER_OFF_CD = ""
                  this.mstData.CUSTOMER_OFF_NM = ""
                  this.mstData.DUE_DATE = moment(String(time)).format('YYYYMMDD')
                  this.mstData.CONTRACT_NO = ""
                  this.mstData.AUTO_YN = "Y"
                  this.mstData.RECV_PERSON = ""
                  //this.mstData.BK_CCY = "VND"
                  this.mstData.BK_RATE = "1"
                  //this.mstData.VAT_CCY = "VND"
                  this.mstData.TEI_CUSTOMER_PK = ""
                  this.mstData.EI_REMARK = ""
                  this.mstData.TCO_BSUSER_PK = ""
                  this.mstData.TAC_ABPL_PK = ""
                  this.mstData.TCO_DEPT_PK = ""
                  this.txtExchange_Rate = "1"
            },
            markDeleteItems() {
                  this.$refs[this.selectedTab].markDeleteItems();
            },
            async getCommonInit() {
                  this.isProcessing = true
                  this.$axios.$post("dso/callproc", {
                              proc: "AC_SEL_6060046_ACNT_CODE_AR",
                              para: [this.mstData.TCO_COMPANY_PK, this.mstData.TR_TYPE_S]
                        })
                        .then((res) => {
                              if (res.data) {
                                    const value = res.data[0]
                                          this.mstData.TRANS_TYPE_PK = value.TRANS_TYPE_PK
                                          this.mstData.TR_TYPE = value.TRANS_TYPE_CD
                                          this.mstData.TR_TPNM = value.TRANS_TYPE_NM
                                          this.mstData.TAC_ABACCTCODE_PK = value.ACCOUNT_PK
                                          this.mstData.AC_CD = value.ACCOUNT_CD
                                          this.mstData.AC_NM = value.ACCOUNT_NM
                                          this.txtTRANS_CR_CD = value.TRANS_CR_CD
                                          this.txtTRANS_CR_PK = value.TRANS_CR_PK
                                          this.txtTRANS_CR_NM = value.TRANS_CR_NM
                                          this.txtTRANS_DR_CD = value.TRANS_DR_CD
                                          this.txtTRANS_DR_PK = value.TRANS_DR_PK
                                          this.txtTRANS_DR_NM = value.TRANS_DR_NM
                                          this.txtTRANS_VAT_CD = value.TRANS_VAT_CD
                                          this.txtTRANS_VAT_PK = value.TRANS_VAT_PK
                                          this.txtTRANS_VAT_NM = value.TRANS_VAT_NM
                                          this.txtVAT_CALC = value.VAT_CALC
                                          this.txtTRANSTP_COST_CD = value.TRANSTP_COST_CD
                                          this.txtTRANSTP_AR_NM_COST = value.TRANSTP_AR_NM_COST
                                          this.txtTRANSTP_AR_PK_COST = value.TRANSTP_AR_PK_COST
                                          this.txtSAMPLE_ACC_PK = value.SAMPLE_ACC_PK
                                          this.txtSAMPLE_ACC_CD = value.SAMPLE_ACC_CD
                                          this.txtSAMPLE_ACC_NM = value.SAMPLE_ACC_NM

                              } else {
                                    this.actionType = "i"
                                    this.clearInput()
                              }
                        })
                        .catch((e) => {
                              this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
                        })
                        .then(() => {
                              this.isProcessing = false
                        })
            },
            toggleLeft() {
                  if (this.showLeft == true) {
                        this.showLeft = false;
                        this.leftCols = 0;
                  } else {
                        this.showLeft = true;
                        this.leftCols = 3;
                  }
            },
            onAmountBook() {
                  this.mstData.TOT_NET_TR_AMT = this._formatNumber(this.mstData.TOT_NET_TR_AMT, 0);
                  this.mstData.TOT_NET_BK_AMT = this._formatNumber(this.mstData.TOT_NET_BK_AMT, 0);
                  this.mstData.TOT_VAT_TR_AMT = this._formatNumber(this.mstData.TOT_VAT_TR_AMT, 0);
                  this.mstData.TOT_VAT_BK_AMT = this._formatNumber(this.mstData.TOT_VAT_BK_AMT, 0);
                  this.mstData.TOTAL_TR       = this._formatNumber(this.mstData.TOTAL_TR, 0);
                  this.mstData.TOTAL_BK       = this._formatNumber(this.mstData.TOTAL_BK, 0);
            },
            onChangRate() {
                  this.getGetRate();
            },
            onChangeAuto() {
                  if (this.mstData.AUTO_YN == 'Y') {
                        this.mstData.VOUCHERNO = "";
                  }
            },
            onChangeTypeInvoice() {
                  this.buttonStatus();
            },
            onShowFullDetails() {
                  if (this.myIcon == "mdi-arrow-up-bold-box-outline") {
                        this.myIcon = "mdi-arrow-down-bold-box-outline";
                        this.showGridMaster = false;
                  } else {
                        this.myIcon = "mdi-arrow-up-bold-box-outline";
                        this.showGridMaster = true;
                  }

                  if (this.showGridMaster)
                        this.limitHeightGridDetails =
                        this.windowHeight - (320 + this.decreaseHeight);
                  else this.limitHeightGridDetails = this.windowHeight - 320;
            },
            async getGetRate() {
                  this.isProcessing = true
                  this.$axios.$post("dso/callproc", {
                              proc: "AC_GET_RATE_EI",
                              para: [this.mstData.TCO_COMPANY_PK, this.mstData.TR_CCY, this.mstData.TR_DATE]
                        })
                        .then((res) => {
                              if (res.data) {
                                    const value = res.data[0]
                                    this.mstData.TR_RATE = value.TR_RATE
                                    this.mstData.BK_RATE = value.BK_RATE

                              } else {
                                    this.actionType = "i"
                                    //this.clearInput()
                              }
                        })
                        .catch((e) => {
                              this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
                        })
                        .then(() => {
                              this.isProcessing = false
                        })
            },
            async getCompanyList() {
                  const dso = {
                        type: "list",
                        selpro: "SYS_SEL_LIST_COMPANY",
                        para: [this.user.PK]
                  };
                  const rows = await this._dsoCall(dso, "select", false);
                  if (rows.length > 0) {
                        this.companyList = rows;
                        this.mstData.TCO_COMPANY_PK = rows[1].PK;
                  } else {
                        this.companyList = [];
                  }
            },     
            async calculateAmount(p_Crca_Pk) {
                  this.isProcessing = true
                  this.$axios.$post("dso/callproc", {
                              proc: "AC_SEL_6060046_AMOUNT_M",
                              para: [p_Crca_Pk]
                        })
                        .then((res) => {
                              if (res.data) {
                              const value = res.data[0]
                              this.mstData.TOT_NET_TR_AMT = this._formatNumber(value.TOT_NET_TR_AMT, 0);
                              this.mstData.TOT_NET_BK_AMT = this._formatNumber(value.TOT_NET_BK_AMT, 0);
                              this.mstData.TOT_VAT_TR_AMT = this._formatNumber(value.TOT_VAT_TR_AMT, 0);
                              this.mstData.TOT_VAT_BK_AMT = this._formatNumber(value.TOT_VAT_BK_AMT, 0);
                              this.mstData.TOTAL_TR       = this._formatNumber(value.TOTAL_TR, 0);
                              this.mstData.TOTAL_BK       = this._formatNumber(value.TOTAL_BK, 0);
                              } 
                        })
                        /*.catch((e) => {
                              this.showNotification('danger', this.$t('error_occurs', 'common'), e.message);
                        })*/
                        
            },
            async searchMaster(p_tac_hgtrh_pk) {
                  const dso = {
                        type: "control",
                        selpro: "AC_SEL_6060046_TAC_CRCA",
                        para: [p_tac_hgtrh_pk]
                  };
                  let row = await this._dsoCall(dso, "select", false);
                  if (row) {
                        this.mstData = {
                              ...row
                        };
                        this.calculateAmount(p_tac_hgtrh_pk);
                        //this.buttonStatus();  
                        this.onAmountBook();
                        this.buttonStatus();
                        this.paras = this.getSearchParas(
                                                        this.mstData.PK,
                                                        this.mstData.VAT_RATE,
                                                        this.mstData.REMARK,
                                                        this.mstData.REMARK2,
                                                        this.mstData.TAC_ABACCTCODE_PK,
                                                        this.mstData.AC_CD,
                                                        this.mstData.AC_NM,
                                                        this.txtTRANS_CR_PK,
                                                        this.txtTRANS_CR_CD,
                                                        this.txtTRANS_CR_NM,
                                                        this.mstData.TR_RATE,
                                                        this.mstData.BK_RATE,
                                                        this.mstData.TR_CCY,
                                                        this.mstData.TR_STATUS,
                                                        this.mstData.EI_STATUS,
                                                        this.mstData.INVOICE_FORM_SYMBOL,
                                                        this.mstData.TCO_COMPANY_PK
                        );
                  }
            },
            onConfirmM() {
                  this.confirm();
            },
            async confirm() {
                  const dso = {
                        type: "process",
                        updpro: "AC_PRO_6060046_CRCA_CONFIRM",
                        para: [this.mstData.PK, '1']
                  };
                  const result = await this._dsoCall(dso, "process", true);
                  if(result.length> 0)
                  {
                        //this.mstData.PK = result[0].PK;
                        this.searchMaster(this.mstData.PK);
                  }
                  
            },
            onCancel() {
                  this.$refs.causeCancelDialog.dialogIsShow = true;
                  //this.cancel();
            },
            cancelPro(item) {
                  this.txtCause_Cancel = item;
                  this.cancel();
            },
            saveMaster() {
                  if (this.validateData('Master')) {
                        this.saveMaster_M();
                  }
            },
            OnChangeCompany() {
                  this.onchangecompany();
            },
            
             async onchangecompany() {

                  const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE',
                        para: [this.mstData.TCO_COMPANY_PK]
                  }
                  this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
                  this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK

                 const dso_from_no = {
                        type: 'list',
                        selpro: 'AC_FORM_NO_EI_V2',
                        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.fromNoList = await this._dsoCall(dso_from_no, 'select', false)
                  this.mstData.FORM_NO = this.fromNoList[0].CODE

                  const dso_from_nos = {
                        type: 'list',
                        selpro: 'AC_FORM_NO_EI_ALL_V2',
                        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.fromNoListS = await this._dsoCall(dso_from_nos, 'select', false)
                  this.lstFrom_NoS = 'ALL'
            

                  const dso_serial_no = {
                        type: 'list',
                        selpro: 'AC_SERIAL_NO_EI_V2',
                        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.serialNoList = await this._dsoCall(dso_serial_no, 'select', false)
                  this.mstData.SERIAL_NO = this.serialNoList[0].CODE

          
                  const dso_serial_noS = {
                        type: 'list',
                        selpro: 'AC_SERIAL_NO_EI_ALL_V2',
                        para: [this.mstData.TCO_COMPANY_PK,this.mstData.TCO_BUSPLACE_PK]
                  }
                  this.serialNoListS = await this._dsoCall(dso_serial_noS, 'select', false)
                  this.lstSerial_NoS = 'ALL'

                   const dso_vatrate_list = {
                        type: 'list',
                        selpro: 'AC_GET_VAT_EI',
                        para: [this.selectedCompany, 'ACCR0110']
                  }
                  this.vatTaxList = await this._dsoCall(dso_vatrate_list, 'select', false)
                  this.mstData.VAT_RATE = "10" //this.vatTaxList[0].PK

                  const parentCodes = ["ACBG0010", "ACAB0110", "GFQC0026", "CODC0120","ACBG0130","ACEI0020","ACEI0010","EACAB080","ACBG0181"]
                  const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
                  if(results.length) {

                  this.slipStatusList     = results[0]  //ACBG0010
                  this.mstData.TR_STATUS  = '1'//this.slipStatusList[1].CODE
                  
                  this.slipStatusList = results[0]
                  this.slipStatusList.unshift({ CODE: 'ALL', NAME: this.$t('all', 'common') }) 
                  this.lstSlip_StatusS = 'ALL'; 
  
                  this.bookCcyList = results[1] //ACAB0110
                  this.mstData.BK_CCY = this.bookCcyList[0].CODE
                  this.mstData.TR_CCY = this.bookCcyList[0].CODE
                  this.mstData.ORDER_CCY = this.bookCcyList[0].CODE
                  this.mstData.VAT_CCY = this.bookCcyList[0].CODE

                  this.reportTypeList = results[2] //GFQC0026
                  this.lstReport_Type = this.reportTypeList[0].CODE

                  this.originList =  results[3] //CODC0120
                  this.mstData.TR_TYPE_S = 'DO'//this.originList[0].NUM1
            
                  //this.voucherTypeList = results[4] //ACBG0130
                  //this.mstData.VOUCHER_TYPE = 'AR' //this.voucherTypeList[0].CODE

                  this.invoiceTypeList = results[5] //ACEI0020
                  this.mstData.INVOICE_TYPE = '2'// this.invoiceTypeList[0].CODE
            
                  this.eiStatusList = results[6] //ACEI0010
                  this.mstData.EI_STATUS = this.eiStatusList[0].CODE

                  this.invoiceDescList = results[7] //EACAB080
                  this.mstData.INVOICE_DESC = this.invoiceDescList[0].CODE  
         
                  this.typeInvoiceList = results[8] //ACBG0181
                  this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE //  typeInvoiceList:[], lstTypeInvoice:'',
                                   
                  }
                  this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                  this.selectedCompany,
                  "ACBG0130",
                  "AR"
                  ]);
                  this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE;
                  this.getCommonInit();

                  this.getGetRate();
            },

            async cancel() {
                  
                  const dso = {
                        type: "process",
                        updpro: "AC_PRO_6060046_CRCA_CANCEL",
                        para: [this.mstData.PK, this.txtCause_Cancel]
                  };
                  const result = await this._dsoCall(dso, "process", true);
                 
                  this.getSearchParas(this.mstData.PK,
                        this.mstData.VAT_RATE,
                        this.mstData.REMARK,
                        this.mstData.REMARK2,
                        this.mstData.TAC_ABACCTCODE_PK,
                        this.mstData.AC_CD,
                        this.mstData.AC_NM,
                        this.txtTRANS_CR_PK,
                        this.txtTRANS_CR_CD,
                        this.txtTRANS_CR_NM,
                        this.mstData.TR_RATE,
                        this.mstData.BK_RATE,
                        this.mstData.TR_CCY,
                        this.mstData.TR_STATUS,
                        this.mstData.EI_STATUS,
                        this.mstData.INVOICE_FORM_SYMBOL,
                        this.mstData.TCO_COMPANY_PK);
                   if(result.length> 0)
                  {
                        this.mstData.PK = result[0].PK;
                        this.searchMaster(this.mstData.PK);
                  }
            },

            async saveMaster_M() {
                  if (this.mstData._rowstatus !== "i" && this.mstData._rowstatus !== "d") {
                        this.mstData._rowstatus = "u";
                  }
                  const dso = {
                        type: "control",
                        selpro: "AC_SEL_6060046_TAC_CRCA",
                        updpro: "AC_UPD_6060046_TAC_CRCA",
                        para: [this.mstData.PK],
                        elname: this.mstPara,
                        data: this.mstData
                  };
                  let row = await this._dsoCall(dso, "update", true);
                  if (row) {
                        this.mstData = {
                              ...row
                        };
                        this.calculateAmount(this.mstData.PK);
                        this.onAmountBook();
                        this.paras = this.getSearchParas(this.mstData.PK,
                              this.mstData.VAT_RATE,
                              this.mstData.REMARK,
                              this.mstData.REMARK2,
                              this.mstData.TAC_ABACCTCODE_PK,
                              this.mstData.AC_CD,
                              this.mstData.AC_NM,
                              this.txtTRANS_CR_PK,
                              this.txtTRANS_CR_CD,
                              this.txtTRANS_CR_NM,
                              this.mstData.TR_RATE,
                              this.mstData.BK_RATE,
                              this.mstData.TR_CCY,
                              this.mstData.TR_STATUS,
                              this.mstData.EI_STATUS,
                              this.mstData.INVOICE_FORM_SYMBOL,
                              this.mstData.TCO_COMPANY_PK);
                  }
            },
            async searchDataGrid() {
                  let pa = [];
                  pa = [this.mstData.TCO_COMPANY_PK,
                        this.fromDate.replace("-", "").replace("-", ""),
                        this.toDate.replace("-", "").replace("-", ""),
                        this.lstSlip_StatusS,
                        this.txtVoucher_NoS,
                        this.txtInv_NoS,
                        this.txtSeqS,
                        this.txtCustomer_Pk,
                        this.lstSerial_NoS,
                        this.lstFrom_NoS
                  ];
                  const dso = {
                        type: "grid",
                        selpro: "AC_SEL_6060046_TAC_CRCA_LST",
                        para: pa
                  };
                  this.dxg_gridSearch = await this._dsoCall(dso, "select", false);
            },
            returnData(data) {
                  this.searchMaster(data);
                 
            },
            onReplicate() {
                  this.replace()
            },
            async replace() {
                 
                  const dso = {
                        type: "process",
                        updpro: "AC_PRO_CRCA_REPLCATE",
                        para: [this.mstData.PK, '1']
                  };
                  const result = await this._dsoCall(dso, "process", true);
                  this.getSearchParas(this.mstData.PK,
                        this.mstData.VAT_RATE,
                        this.mstData.REMARK,
                        this.mstData.REMARK2,
                        this.mstData.TAC_ABACCTCODE_PK,
                        this.mstData.AC_CD,
                        this.mstData.AC_NM,
                        this.txtTRANS_CR_PK,
                        this.txtTRANS_CR_CD,
                        this.txtTRANS_CR_NM,
                        this.mstData.TR_RATE,
                        this.mstData.BK_RATE,
                        this.mstData.TR_CCY,
                        this.mstData.TR_STATUS,
                        this.mstData.EI_STATUS,
                        this.mstData.INVOICE_FORM_SYMBOL,
                        this.mstData.TCO_COMPANY_PK);
                  if(result.length> 0)
                  {
                        this.mstData.PK = result[0].PK;
                        this.searchMaster(this.mstData.PK);
                  }
            },
            valueChanged(e, colName, rowIndex) {
                  const newValue = e ? "Y" : "N";
                  this.changeValue(newValue, colName, rowIndex, true);
            },
            changeValue(value, key, idx, isModified) {
                  this.dxg_gridBizPlace.map((item, index) => {
                        if (index === idx) {
                              this.$set(item, key, value);
                              if (isModified && item.PK) {
                                    item._rowstatus = "u";
                              }
                        }
                  });
            },
            openEInvoiceDialog()
            {
                this.$refs.eInvoiceRefDialog.dialogIsShow = true;         
            },
            async exportReport() {
                  try {
                        const data_seach = [
                              this.mstData.SEQ,
                              this.mstData.BK
                        ];
                        this.processingDialog = true;
                        const res = await this.$axios.$get("/report/rpt6060010/report1", {
                              responseType: "blob",
                              params: {
                                    proc: "AC_RPT_6060030_HISTORY_AR",
                                    para: data_seach
                              }
                        });
                        if (res) {
                              this.processingDialog = false;
                              this.showNotification(
                                    "success",
                                    this.$t("export_report_successful"),
                                    "",
                                    4000
                              );
                              let blob = new Blob([res], {
                                    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                              });
                              let url = window.URL.createObjectURL(blob);
                              window.open(url);
                        } else {
                              this.processingDialog = false;
                              this.showNotification(
                                    "danger",
                                    this.$t("fail_to_export_report"),
                                    "",
                                    4000
                              );
                        }
                  } catch (e) {
                        this.processingDialog = false;
                        this.showNotification("danger", e.message, "", 4000);
                  }
            },
            returnEInvoiceRef (data)
            {
                  //console.log(data);
                  this.mstData.INVOICE_NO_REF   = data.INVOICE_NO;
                  this.mstData.INVOICE_DT_REF   = data.INVOICE_DATE;
                  this.mstData.SERIAL_NO_REF    = data.SERIAL_NO;
                  this.mstData.FORM_NO_REF      = data.FORM_NO;
                  this.mstData.INVOICE_PK_REF   = data.TEI_EINVOICE_M_PK;
                  this.txtPK_REF                = data.PK;
                  this.onChangeAdjustType();
            },
            async onChangeAdjustType() {
                  const dso = {
                        type: "process",
                        updpro: "AC_SEL_6060046_ADJUST",
                        para: [this.mstData.TCO_COMPANY_PK,this.mstData.ADJUST_TYPE,this.txtPK_REF ]
                  };
                  const result = await this._dsoCall(dso, "process", false);
                  if(result.length> 0)
                  {
                        this.mstData.ADJUST_INFO = result[0].PK;
                  }
                  
            },
            onPrint() {}

      }
}
</script>

<style>
.v-text-field.v-text-field--solo .v-input__control {
      min-height: 10px;
}

.v-select__selections {
      min-height: 10px
}
</style>
