<template>
    <v-container fluid class="pa-0" v-resize="onResize">
        <v-row>
            <!--left panel-->
            <v-col class="px-0" v-show="showLeft" :cols="leftCols">
                <v-card class="pa-0">
                    <v-container fluid class="pb-0">
                        <v-row dense>
                            <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                                <datePicker :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker>
                            </v-col>
                            <v-col lg="5" cols="12" class="py-1">
                                <datePicker :label="$t('fromdate')" :inputValue="fromDate" :defaultType="'startOfMonth'" @returnValue="fromDate = $event">
                                </datePicker>
                            </v-col>
                            <v-col lg="5" cols="12" class="py-1">
                                <datePicker :inputValue="toDate" :defaultType="'endOfMonth'" :label="$t('to_date')" @returnValue="toDate = $event">
                                </datePicker>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col lg="6" cols="12" class="py-1">
                                <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="lstSlip_StatusS"></v-select>
                            </v-col>
                            <v-col lg="6" cols="12" class="py-1">
                                <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txtVoucher_NoS"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col lg="6" cols="12" class="py-1">
                                <v-text-field clearable dense hide-details :label="$t('inv_no')" v-model="txtInv_NoS"></v-text-field>
                            </v-col>
                            <v-col lg="6" cols="12" class="py-1">
                                <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeqS"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col lg="3" cols="12" class="py-1">
                                <v-text-field clearable dense hide-details :label="$t('customer_code')" @dblclick="openPartnerDialogS" v-model="txtCustomer_CDS"></v-text-field>
                                <v-text-field v-show="false" :label="$t('customer_code')" v-model="txtCustomer_Pk"></v-text-field>
                            </v-col>
                            <v-col lg="9" cols="12" class="py-1">
                                <v-text-field dense hide-details readonly :label="$t('customer_name')" @dblclick="openPartnerDialogS" v-model="txtCustomer_NMS"></v-text-field>
                            </v-col>
    
                        </v-row>
                        <v-row dense>
                            <v-col lg="6" cols="12" class="py-1">
                                <v-select dense hide-details item-value="SERIAL_NO_CODE" item-text="SERIAL_NO_NAME" :label="$t('serial_no')" :items="serialno_list_all" v-model="lstSerial_NoS"></v-select>
                            </v-col>
                            <v-col lg="6" cols="12" class="py-1">
                                <v-select dense hide-details item-value="FORM_NO_CODE" item-text="FORM_NO_NAME" :label="$t('form_no')" :items="formno_list_all" v-model="lstFrom_NoS"></v-select>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col lg="12" cols="12" class="py-1">
                                <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceListS" v-model="lstBizPlace"></v-select>
                            </v-col>
                            <v-col lg="9" cols="12" class="py-1">
                                <v-select background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" dense hide-details item-value="CODE" item-text="NAME" :label="$t('type_invoice')" :items="typeInvoiceList" v-model="lsyInvoice_Form_Symbol" @change="onChangeTypeInvoice"></v-select>
                            </v-col>
                            <v-col lg="3" cols="12" class="py-1">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="search()" />
                                </div>
                            </v-col>
                        </v-row>
                        <!--left table-->
                        <v-row dense align="center" justify="center">
                            <v-col cols="12">
                                <v-card tile>
                                    <DxDataGrid ref="gridSearch" :data-source="dxg_gridSearch" :column-auto-width="true" column-resizing-mode="widget" :allow-column-resizing="true" :show-borders="true" :show-row-lines="true" :show-column-lines="true" :hoverStateEnabled="true" :selection="{ mode: 'single' }" :height="limitHeight - 180" :onRowClick="onRowClickLeft" :onSelectionChanged="onSelectionChanged">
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
                                            <input type="checkbox" :checked="data.value === 'Y' ? true : false" @change="
                              valueChanged(
                                $event.target.checked,
                                data.column.dataField,
                                data.rowIndex
                              )
                            " />
                                        </template>
                                        <DxSelection mode="multiple" selectAllMode="true" :allow-select-all="true" :show-selection-controls="true" />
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
                                        <v-btn icon tile :color="currentTheme" @click="toggleLeft">
                                            <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
                                            <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
                                        </v-btn>
                                    </div>
                                </v-col>
                                <v-col lg="11" cols="12" class="text-right">
                                    <div class="d-flex justify-end">
                                        <!-- Copy -->
                                        <BaseButton icon_type="sync" :btn_text="$t('copy')" :disabled="btnCopy" @onclick="onCopy()" />
    
                                        <!-- Confirm -->
                                        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="btnConfirm" @onclick="onConfirmM()" />
    
                                        <!-- Cancel -->
                                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btnCancel" @onclick="onCancel()" />
    
                                        <!-- Replace -->
                                        <BaseButton icon_type="sync" :btn_text="$t('replicate')" :disabled="btnReplace" @onclick="onReplicate()" />
    
                                        <!-- Add -->
                                        <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="btnAddMaster" @onclick="addNewMaster()" />
    
                                        <!-- Save -->
                                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnSaveMaster" @onclick="saveMaster()" />
    
                                        <!-- Delete -->
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btnDeleteMaster" @onclick="openDeleteDialog()" />
    
                                        <!-- Report -->
                                        <BaseButton icon_type="print" :btn_text="$t('report_excel')" :disabled="!btnPrint" @onclick="exportReport('EXCEL')" />
                                        <BaseButton icon_type="print" :btn_text="$t('report_pdf')" :disabled="!btnPrint" @onclick="exportReport('PDF')" />
                                    </div>
                                </v-col>
                            </v-row>
                            <!-- row 1  -->
                            <v-row dense>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="mstData.TCO_COMPANY_PK" @change="OnChangeCompany"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <datePicker :label="$t('trans_date')" @returnValue="mstData.TR_DATE = $event; mstData.INVOICE_DATE = $event;" :rules="validationRule.require" :inputValue="mstData.TR_DATE" background-color="yellow lighten-4" validate-on-blur ></datePicker>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-checkbox dense hide-details class="my-1" :label="$t('auto')" true-value="Y" false-value="N" v-model="mstData.AUTO_YN" @change="onChangeAuto"></v-checkbox>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="mstData.VOUCHER_TYPE"></v-select>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details validate-on-blur :label="$t('voucher_no')" v-model="mstData.VOUCHERNO"></v-text-field>
                                </v-col>
    
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('seq')" v-model="mstData.SEQ"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="CODE" :label="$t('origin')" :items="originList" v-model="mstData.TR_TYPE_S" @change="OnChangeOrigin"></v-select>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-select background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" dense hide-details item-value="CODE" item-text="NAME" :label="$t('type_invoice')" :items="typeInvoiceList" v-model="mstData.INVOICE_FORM_SYMBOL" @change="onChangeTypeInvoice"></v-select>
                                </v-col>
                                <!-- <v-col lg="1" cols="12" class="py-1"> </v-col> -->
                            </v-row>
                            <!-- row 2  -->
                            <v-row dense>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details v-model="mstData.CONSIGNOR_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details readonly :label="$t('ar_code')" @dblclick="openPartnerDialog('CONSIGNOR')" v-model="mstData.CONSIGNOR_CD" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="mstData.TCO_BUSPLACE_PK" @change="OnChangeBizPlace" ></v-select>
                                </v-col>
    
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="mstData.TR_STATUS" :disabled="true"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <datePicker :label="$t('invoicedate')" @returnValue="mstData.INVOICE_DATE = $event" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" :inputValue="mstData.INVOICE_DATE">
                                    </datePicker>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="CODE" :label="$t('trans_ccy')" :items="bookCcyList" v-model="mstData.TR_CCY" @change="onChangRate" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('trans_ccy_name')" v-model="mstData.TR_RATE" background-color="yellow lighten-4" @change="onChangRateTR" validate-on-blur :rules="validationRule.require"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <BaseDatePicker default :label="$t('takein_date')" v-model="mstData.TAKEIN_DATE"/>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <BaseInput default :label="$t('duedt_exp')" v-model="mstData.MAT_DUEDT_EXP"/> 
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <BaseDatePicker default :label="$t('duedate')" v-model="mstData.DUE_DATE"/>
                                    <!-- <datePicker :label="$t('duedate')" @returnValue="mstData.DUE_DATE = $event" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" :inputValue="mstData.DUE_DATE">
                                    </datePicker> -->
                                </v-col>
                            </v-row>
                            <!-- row 3  -->
                            <v-row dense>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field v-model="mstData.IMPORTER_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details readonly :label="$t('importer_cd')" @dblclick="openPartnerDialog('IMPORTER')" v-model="mstData.IMPORTER_CD"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" dense hide-details item-value="FORM_NO_CODE" item-text="FORM_NO_NAME" :label="$t('form_no')" :items="formno_list" v-model="mstData.FORM_NO"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" dense hide-details item-value="SERIAL_NO_CODE" item-text="SERIAL_NO_NAME" :label="$t('serial_no')" :items="serialno_list" v-model="mstData.SERIAL_NO"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('invoice_no')" v-model="mstData.INVOICE_NO"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('vat_tax')" :items="vatTaxList" v-model="mstData.VAT_RATE" @change="onChangeVAT"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field v-model="mstData.TAC_ABACCTCODE_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details readonly :label="$t('account_cd')" @dblclick="openAccountDialog" v-model="mstData.AC_CD"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field dense hide-details readonly :label="$t('account_nm')" v-model="mstData.AC_NM">
                                    </v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                     <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('report_type')" :items="reportTypeList" v-model="lstReport_Type"></v-select>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <!-- row 4  -->
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('address')" v-model="mstData.ADDR1" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require"></v-text-field>
                                    <v-text-field v-model="mstData.ADDR2" v-show="false"></v-text-field>
                                    <v-text-field v-model="mstData.ADDR3" v-show="false"></v-text-field>
                                </v-col>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field dense hide-details item-value="PK" item-text="TEXT" :label="$t('tax_code')" v-model="mstData.TAX_CODE" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require"></v-text-field>
                                </v-col>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('desc_ar')" v-model="mstData.REMARK" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require"></v-text-field>
                                </v-col>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('local_desc_ar')" v-model="mstData.REMARK2" background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require"></v-text-field>
                                </v-col>
                            </v-row>
                            <v-row dense v-show="true">
                                <!-- row 5  -->
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field v-model="mstData.TRANS_TYPE_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details :label="$t('trans_type_cd')" @dblclick="openTransactionTypeDialog" v-model="mstData.TR_TYPE"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field dense hide-details readonly :label="$t('trans_type_nm')" v-model="mstData.TR_TPNM">
                                    </v-text-field>
                                </v-col>
    
                                <v-col lg="9" cols="12" class="py-1">
                                    <v-row dense>
                                        <v-col lg="2" cols="12" class="py-1"><v-text-field clearable dense hide-details :label="$t('net_amount')" v-model="mstData.TOT_NET_TR_AMT"></v-text-field></v-col>
                                        <v-col lg="2" cols="12" class="py-1"><v-text-field clearable dense hide-details :label="$t('book_amount')" v-model="mstData.TOT_NET_BK_AMT"></v-text-field></v-col>
                                        <v-col lg="2" cols="12" class="py-1"><v-text-field clearable dense hide-details :label="$t('vat_net')" v-model="mstData.TOT_VAT_TR_AMT"></v-text-field></v-col>
                                        <v-col lg="2" cols="12" class="py-1"><v-text-field clearable dense hide-details :label="$t('vat_book')" v-model="mstData.TOT_VAT_BK_AMT"></v-text-field></v-col>
                                        <v-col lg="2" cols="12" class="py-1"><v-text-field clearable dense hide-details :label="$t('total_net_amount')" v-model="mstData.TOTAL_TR"></v-text-field></v-col>
                                        <v-col lg="2" cols="12" class="py-1"><v-text-field clearable dense hide-details :label="$t('total_book_amount')" v-model="mstData.TOTAL_BK"></v-text-field></v-col>
    
                                    </v-row> 
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col lg="12" cols="12" class="py-1">
                                    <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                        <v-icon color="orange darken-2">{{ this.myIcon }}</v-icon>
                                    </v-btn>
                                </v-col>
                            </v-row>
                            <v-row justify="start" v-if="showGridMaster">
                                <!-- row 10  -->
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field v-model="mstData.COLLECTION_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details :label="$t('ar_collection_cd')" @dblclick="openPartnerDialog('COLLECTION')" v-model="mstData.COLLECTION_CD"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="CODE" :label="$t('order_ccy')" :items="bookCcyList" v-model="mstData.ORDER_CCY"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('order_ccy_name')" v-model="mstData.ORDER_TRRATE"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('invocie_type')" :items="invoiceTypeList" v-model="mstData.INVOICE_TYPE" :disabled="true"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <datePicker :label="$t('declaredate')" @returnValue="mstData.DECLARE_DT = $event" :rules="validationRule.require" :inputValue="mstData.DECLARE_DT">
                                    </datePicker>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('declaration_no')" v-model="mstData.DECLARE_NO"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('ei_status')" :items="eiStatusList" v-model="mstData.EI_STATUS" :disabled="true"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field dense hide-details item-value="PK" item-text="TEXT" :label="$t('bank_account')" v-model="mstData.BANK_ACCOUNT"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('duration')" v-model="mstData.DURATION"></v-text-field>
                                </v-col>
                                <!-- <v-col lg="1" cols="12" class="py-1">
                                   
                                </v-col> -->
    
                                <!-- row 11  -->
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field v-model="mstData.CUSTOMER_OFF_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details :label="$t('customer_off_cd')" @dblclick="openPartnerDialog('CUSTOMER_OFF')" v-model="mstData.CUSTOMER_OFF_CD"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="CODE" :label="$t('vat_ccy')" :items="bookCcyList" v-model="mstData.VAT_CCY"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('book_ccy_name')" v-model="mstData.BK_RATE"></v-text-field>
                                </v-col>
    
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-checkbox dense hide-details class="my-1" :label="$t('sample')" true-value="Y" false-value="N" v-model="mstData.SAMPLE_YN"></v-checkbox>
                                </v-col>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field v-model="txtContract_PK" v-show="false"></v-text-field>
                                    <v-text-field dense hide-details readonly :label="$t('contract')" @dblclick="openPartnerDialog('CONTRACT')" v-model="mstData.CONTRACT_NO"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('recv_person')" v-model="mstData.RECV_PERSON"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('enclose')" v-model="mstData.ENCLOSE"></v-text-field>
                                </v-col>
    
                                <!-- row 12  -->
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('buyer')" v-model="mstData.BUYER_NAME"></v-text-field>
                                </v-col>
                                <v-col lg="3" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details :label="$t('address_buyer')" v-model="mstData.BUYER_ADDR1"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('invoice_desc')" :items="invoiceDescList" v-model="mstData.INVOICE_DESC"></v-select>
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
                                    <v-tabs-items v-model="tabAR" class="mb-2" height="30" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly">
                                        <v-tab-item v-for="item in itemsTab" :key="item.tab">
                                            <div class="d-flex">
                                                <component :refe="tabAR" :paras="paras" v-bind:is="item.content" @retunData="returnData($event)"></component>
                                            </div>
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
        <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :EiType="EiType" :companyPK="this.companyPK1" :bizPlace="this.lstBizPlace" ></partner-dialog>
        <bussiness-partner-dialog ref="bussinessPartnerDialog" @callBackData="mappingPartner"></bussiness-partner-dialog>
        <delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog>
        <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
        <v-text-field v-show="false" v-model="mstData.PK"></v-text-field>
    </v-container>
    </template>
    
    <script>
    import moment from "moment";
    import DataGridView from "@/components/control/DataGridView";
    const findValueDeep = require("deepdash/findValueDeep");
    export default {
        layout: "default",
        middleware: "user",
        components: {
            DataGridView,
            bussinessPartnerDialog: () =>
                import("@/components/dialog/BussinessPartnerDialog"),
            transactionTypeDialog: () =>
                import("@/components/dialog/TransactionTypeDialog"),
            causeCancelDialog: () => import("@/components/dialog/CauseCancelDialog"),
            accountDialog: () => import("@/components/dialog/AccountEiDialog"),
            partnersDialog: () => import("@/components/dialog/PartnerEiDialog"),
            partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
            DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
            datePicker: () => import("@/components/control/DatePicker"),
            tabControlItem: () => import("@/components/part/60/60/6060056_controlitem"),
            tabItemInfo: () => import("@/components/part/60/60/6060056_itemInfo"),
            tabTaxCalcution: () => import("@/components/part/60/60/6060056_taxCalcution"),
            tabCosting: () => import("@/components/part/60/60/6060056_costing"),
            tabPL: () => import("@/components/part/60/60/6060056_pl"),
        },
    
        data: () => ({
            itemsTab: [{
                    tab: "Control Item",
                    content: "tabControlItem",
                },
                {
                    tab: "Item Info",
                    content: "tabItemInfo",
                },
                {
                    tab: "Tax Calculation",
                    content: "tabTaxCalcution",
                },
                /* {
                                        tab: 'Costing',
                                        content: 'tabCosting'
                                  },*/
                {
                    tab: "PL",
                    content: "tabPL",
                },
            ],
            myIcon: "mdi-arrow-down-bold-box-outline",
            typeInvoiceList: [],
            showGridMaster: false,
            chkactive: "",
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
            txtTRANS_CR_CD: "",
            txtTRANS_CR_PK: "",
            txtTRANS_CR_NM: "",
            txtTRANS_DR_CD: "",
            txtTRANS_DR_PK: "",
            txtTRANS_DR_NM: "",
            txtTRANS_VAT_CD: "",
            txtTRANS_VAT_PK: "",
            txtTRANS_VAT_NM: "",
            txtVAT_CALC: "",
            txtTRANSTP_COST_CD: "",
            txtTRANSTP_AR_NM_COST: "",
            txtTRANSTP_AR_PK_COST: "",
            txtSAMPLE_ACC_PK: "",
            txtSAMPLE_ACC_CD: "",
            txtSAMPLE_ACC_NM: "",
            tab: null,
            tabSub: "",
            from_menu: false,
            on: "",
            tabAR: undefined,
            dxg_gridSearch: [],
            txtCrca_Pk: "",
            txtCustomer_Pk: "",
            txtExchange_Rate: "",
            selectedTab: undefined,
            companyList: [],
            invoiceTypeList: [],
            invoiceDescList: [],
            eiStatusList: [],
            bizPlaceList: [],
            bizPlaceListS: [],
            lstBizPlace: 0,
            slipStatusListS: [],
            lstSlip_StatusS: "",
            originList: [],
            lstOrigin: "",
            slipStatusList: [],
            vatTaxList: [],
            vatCcyList: [],
            voucherTypeList: [],
            txtVoucher_Type: "",
            txtVoucher_NoS: "",
            txtInv_NoS: "",
            txtSeqS: "",
            txtCustomer_CDS: "",
            txtCustomer_NMS: "",
            bookCcyList: [],
            lstReport_Type: "",
            reportTypeList: [],
            serialNoListS: [],
            lstSerial_NoS: "",
            serialNoList: [],
            transCcyList: [],
            orderCcyList: [],
            selectedBookCcy: "",
            treeList: [],
            activeNodes: [],
            txtEnclose: "",
            txtCause_Cancel: "",
            upperBizCenterCode: "",
            bizCenterPK: "",
            bizCenterP_PK: "",
            bizCenterCode: "",
            active: "Y",
            declareDateMenu: false,
            transDateMenu: false,
            transDate: "",
            fromDateMenu: false,
            fromDate: "",
            toDateMenu: false,
            toDate: "",
            confirmDateMenu: false,
            confirmDate: "",
            dueDateMenu: false,
            description: "",
            companyGroupList: [],
            companyGroup: "",
            selectedItemKeysMaster: [],
            formIsValid: undefined,
            searchData: {
                value: "",
                type: "",
            },
            actionType: "",
            deleteProps: {},
            txtAR_PK: "",
            txtAR_Code: "",
            txtAR_Name: "",
            invoiceDateMenu: false,
            invoiceDate: "",
            fromNoListS: [],
            lstFrom_NoS: "",
            fromNoList: [],
            txtContract_PK: "",
            txtSlip_Status: "",
            gridSearch: [],
            paras_vat: "",
            paras_remark: "",
            paras_remark2: "",
            mstData: null,
            mstPara: [],
            paras: "",
            selectList: [],
            listTacCrcaPK: "",
            month: "",
            btnCopy: true,
            formno_list: [],
            formno_list_all: [],
            serialno_list:[],
            serialno_list_all:[],
            EiType: true,
            searchPartnerType: true,
            ActionPop: "",
            companyPK1: 0,
            lsyInvoice_Form_Symbol:""
        }),
    
        created() {
            // this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.getListCodes();
            this.initMasterData();
            this.getGetRate();
            this.initPara();
        },
    
        computed: {
            user() {
                return this.$store.getters["auth/user"];
            },
    
            limitHeight() {
                return this.windowHeight - 220; // return this.windowHeight - 290;
            },
    
            limitHeight_S() {
                return this.windowHeight - 120;
            },
    
            dtlGridCols() {
                return 12 - this.ctlCols;
            },
            rightCols() {
                return 12 - this.leftCols;
            },
        },
    
        watch: {
            // selectedCompany(val) {
            //     if (val) {
            //         this.search();
            //     }
            // },
            month(val) {
                if (val) {
                    this.fromDate = val + "01";
                    this.toDate = val + this._maxDateOfMonth(val);
                }
            },
            async "mstData.TR_DATE"(val) {
                if (val) {
                    this.getGetRate()
                }
            },
            async "mstData.MAT_DUEDT_EXP"(val) {
                if (val) {
                    this.mstData.DUE_DATE  = moment(this.mstData.TAKEIN_DATE).add(this.mstData.MAT_DUEDT_EXP, 'days').format("YYYYMMDD");
                }
            },
            async "mstData.DUE_DATE"(val) {
                if (val) {
                    this.mstData.MAT_DUEDT_EXP = this._getDiffBetweenDateTime(this.mstData.TAKEIN_DATE, val);
                }
            }
        },
    
        methods: {
            async getListCodes() {
    
                const result = await this._getCompanyByUser(this.user.PK);
                if (result) {
                    this.companyList = result;
                    this.mstData.TCO_COMPANY_PK = this.companyList[0].PK
                }
                const dso_bizplace_list = {
                    type: "list",
                    selpro: "SYS_SEL_BIZ_PLACE_V2",
                    para: [this.mstData.TCO_COMPANY_PK, this.user.PK],
                };
                this.bizPlaceList = await this._dsoCall(
                    dso_bizplace_list,
                    "select",
                    false
                );
                if (this.bizPlaceList.length > 0) {
                    this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
                    this.bizPlaceListS = this.bizPlaceList;
                    this.lstBizPlace = this.bizPlaceListS[0].PK;
                }
    
                const dso_formno_list = {
                    type: "list",
                    selpro: "AC_SEL_FORM_NO_NOCACHE",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.TR_DATE],
                };
    
                this.formno_list = await this._dsoCall(dso_formno_list, "select", false);
                if (this.formno_list.length > 0) {
                    this.mstData.FORM_NO = this.formno_list[0].FORM_NO_CODE;
                    this.formno_list_all = [...this.formno_list];
                    this.formno_list_all.unshift({
                        FORM_NO_CODE: "ALL",
                        FORM_NO_NAME: this.$t("all_select"),
                        SERIAL_NO_CODE: "ALL",
                        SERIAL_NO_NAME: this.$t("all_select"),
                    });
                    this.lstFrom_NoS = "ALL";
                }    
    
                const dso_serialno_list = {
                    type: "list",
                    selpro: "AC_SEL_SERIAL_NO_NOCACHE",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.FORM_NO, this.mstData.TR_DATE],
                };
    
                this.serialno_list = await this._dsoCall(dso_serialno_list, "select", false);
                if (this.serialno_list.length > 0) {
                    this.mstData.SERIAL_NO = this.serialno_list[0].SERIAL_NO_CODE;
                    this.serialno_list_all = [...this.serialno_list];
                    this.serialno_list_all.unshift({
                        FORM_NO_CODE: "ALL",
                        FORM_NO_NAME: this.$t("all_select"),
                        SERIAL_NO_CODE: "ALL",
                        SERIAL_NO_NAME: this.$t("all_select"),
                    });
                    this.lstSerial_NoS = "ALL";
                }
    
    
                const dso_vatrate_list = {
                    type: "list",
                    selpro: "AC_GET_VAT_EI",
                    para: [this.mstData.TCO_COMPANY_PK, "ACCR0110"],
                };
                this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
                if(this.vatTaxList.length)
                {
                    this.mstData.VAT_RATE = this.vatTaxList[0].CODE; //this.vatTaxList[0].PK
                }
    
                const parentCodes = [
                    "ACBG0010",
                    "ACAB0110",
                    "GFQC0026",
                    "CODC0120",
                    "ACBG0130",
                    "ACEI0020",
                    "ACEI0010",
                    "EACAB080",
                    "ACBG0181",
                    "EACAB004",
                ];
                const results = await this._getCommonCode2(
                    parentCodes,
                    this.user.TCO_COMPANY_PK
                );
                if (results.length) {
                    this.slipStatusList = results[0]; //ACBG0010
                    this.mstData.TR_STATUS = "1"; //this.slipStatusList[1].CODE
    
                    this.slipStatusList = results[0];
                    this.slipStatusList.unshift({
                        CODE: "ALL",
                        NAME: this.$t("all"),
                    });
                    this.lstSlip_StatusS = "ALL";
    
                    this.bookCcyList = results[1]; //ACAB0110
                    this.mstData.BK_CCY = this.bookCcyList[0].CODE;
                    this.mstData.TR_CCY = this.bookCcyList[0].CODE;
                    this.mstData.ORDER_CCY = this.bookCcyList[0].CODE;
                    this.mstData.VAT_CCY = this.bookCcyList[0].CODE;
    
                    this.reportTypeList = results[2]; //GFQC0026
                    this.lstReport_Type = this.reportTypeList[0].CODE;
    
                    this.originList = results[3]; //CODC0120
                    this.mstData.TR_TYPE_S = "DO"; //this.originList[0].NUM1
    
                    //this.voucherTypeList = results[4]; //ACBG0130
                    //this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE;// "AR"; //this.voucherTypeList[0].CODE
    
                    this.invoiceTypeList = results[5]; //ACEI0020
                    this.mstData.INVOICE_TYPE = this.invoiceTypeList[0].CODE;
    
                    this.eiStatusList = results[6]; //ACEI0010
                    this.mstData.EI_STATUS = this.eiStatusList[0].CODE;
    
                    this.invoiceDescList = results[7]; //EACAB080
                    this.mstData.INVOICE_DESC = this.invoiceDescList[0].CODE;
    
                    // this.typeInvoiceList = results[8]; //ACBG0181
                    // this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
    
                    // voucher YN EACAB004
                    var get_auto = "",
                        arr_auto = results[9];
                    for (var i = 0; i < arr_auto.length; i++) {
                        if (arr_auto[i].DEF_YN == "Y") {
                            get_auto = arr_auto[i].CODE;
                            this.mstData.AUTO_YN = arr_auto[i].CODE;
                        }
                    }
                    if (get_auto == "") {
                        this.mstData.AUTO_YN = "N";
                    }
                }
    
                // this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                //     this.selectedCompany,
                //     "ACBG0130",
                //     "AR",
                // ]);
                // if (this.voucherTypeList.length > 0) {
                //     this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
                // }
    
                // this.typeInvoiceList = await this._callProcedure("ac_sel_einvoice_type", [
                //     this.selectedCompany,
                //     this.mstData.TCO_BUSPLACE_PK, //this.lstBizPlace,
                //     "Y",
                //     "Y",
                // ]);
                // if (this.typeInvoiceList.length > 0) {
                //     this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
                //     this.lsyInvoice_Form_Symbol = this.typeInvoiceList[0].CODE; 
                // }
                const dso = {
                        type: "list",
                        updpro: "ac_sel_voucher_type",
                        para: [this.mstData.TCO_COMPANY_PK,
                        "ACBG0130",
                        "AR"],
                    };
                    this.voucherTypeList = await this._dsoCall(dso, "process", false);
                    if (this.voucherTypeList.length > 0) {
                    this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
                }
    
                const dso1 = {
                        type: "list",
                        updpro: "ac_sel_einvoice_type",
                        para: [ this.mstData.TCO_COMPANY_PK,
                                this.mstData.TCO_BUSPLACE_PK, //this.lstBizPlace,
                                "Y",
                                "Y"],
                    };
                    this.typeInvoiceList = await this._dsoCall(dso1, "process", false);
                    if (this.typeInvoiceList.length > 0) {
                        this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
                        this.lsyInvoice_Form_Symbol = this.typeInvoiceList[0].CODE; 
                }   
                this.getCommonInit();
    
                this.getGetRate();
            },
    
            formatDate(date) {
                if (!date) {
                    const time = new Date();
                    return moment(time).format(this.curLang.DATE_FORMAT.toUpperCase());
                }
                return moment(date).format(this.curLang.DATE_FORMAT.toUpperCase());
            },
    
            openDeleteDialog() {
                if (!this.mstData.PK) {
                    return this.showNotification(
                        "danger",
                        this.$t("alert"),
                        this.$t("please_choose_a_node_first")
                    );
                }
                this.$refs.deleteDialog.dialogIsShow = true;
                this.deleteProps = {
                    proc: "AC_UPD_6060056_TAC_CRCA",
                    para: [
                        "d",
                        this.mstData.PK,
                        this.mstData.TCO_COMPANY_PK,
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                        "",
                    ],
                    arrayName: "treeList",
                };
                this.clearInput();
                this.buttonStatus();
            },
    
            openAccountDialog() {
                this.$refs.accountDialog.dialogIsShow = true;
            },
            openPartnerDialogS() {
                if (this.mstData.INVOICE_FORM_SYMBOL !== "P" && this.mstData.INVOICE_FORM_SYMBOL !== "T") {
                    this.EiType = true;
                    this.searchPartnerType = true;
                } else {
                    this.EiType = false;
                    this.searchPartnerType = false;
                }
                this.companyPK1 = this.mstData.TCO_COMPANY_PK;
                this.ActionPop = "SEARCH"
                this.$refs.partnerDialog.dialogIsShow = true;
            },
            openPartnerDialog(obj = "") {
                if (this.mstData.INVOICE_FORM_SYMBOL !== "P" && this.mstData.INVOICE_FORM_SYMBOL !== "T") {
                    this.EiType = true;
                    this.searchPartnerType = true;
                } else {
                    this.EiType = false;
                    //this.$refs.bussinessPartnerDialog.dialogIsShow = true;
                    this.searchPartnerType = false;
                }
                this.companyPK1 = this.mstData.TCO_COMPANY_PK;
                // console.log('vng-154-dvg^_^: > file: 6060010.vue > line 887 > openPartnerDialog > this.companyPK', this.companyPK);
                this.ActionPop = obj
                this.$refs.partnerDialog.dialogIsShow = true;
            },
            mappingAccount(item) {
    
                this.mstData.TAC_ABACCTCODE_PK = item.PK;
                this.mstData.AC_CD = item.AC_CD;
                this.mstData.AC_NM = item.AC_NM;
    
            },
            mappingPartner(item) {
                // console.log(item);
                // console.log("this.searchPartnerType " + this.searchPartnerType);
                //if (this.searchPartnerType !== false) {
                switch (this.ActionPop) {
                    case "CONSIGNOR":
                        this.mstData.CONSIGNOR_PK = item.PK;
                        this.mstData.CONSIGNOR_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.CONSIGNOR_NM = item.PARTNER_NAME;
    
                        this.mstData.IMPORTER_PK = item.PK;
                        this.mstData.IMPORTER_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.IMPORTER_NM = item.PARTNER_NAME;
    
                        this.mstData.COLLECTION_PK = item.PK;
                        this.mstData.COLLECTION_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.COLLECTION_NM = item.PARTNER_NAME;
    
                        this.mstData.CUSTOMER_OFF_PK = item.PK;
                        this.mstData.CUSTOMER_OFF_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.CUSTOMER_OFF_NM = item.PARTNER_NAME;
    
                        this.mstData.TAX_CODE = item.TAX_CODE;
    
                        this.mstData.ADDR1 = item.ADDR1;
                        this.mstData.ADDR2 = item.ADDR2;
                        this.mstData.ADDR3 = item.ADDR3;
    
                        this.mstData.TEI_CUSTOMER_PK = item.TEI_CUSTOMER_PK;
                        break;
                    case "IMPORTER":
                        this.mstData.IMPORTER_PK = item.PK;
                        this.mstData.IMPORTER_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.IMPORTER_NM = item.PARTNER_NAME;
                        break;
                    case "COLLECTION":
                        this.mstData.COLLECTION_PK = item.PK;
                        this.mstData.COLLECTION_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.COLLECTION_NM = item.PARTNER_NAME;
                        break;
                    case "CUSTOMER_OFF":
                        this.mstData.CUSTOMER_OFF_PK = item.PK;
                        this.mstData.CUSTOMER_OFF_CD = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        this.mstData.CUSTOMER_OFF_NM = item.PARTNER_NAME;
                        break;
                    case "CONTRACT":
                        this.txtContract_PK = item.PK;
                        this.mstData.CONTRACT_NO = item.PARTNER_ID + "-" + item.PARTNER_NAME;
                        break;
                    case "SEARCH":
                        this.txtCustomer_CDS = item.PARTNER_ID;
                        this.txtCustomer_Pk = item.PK;
                        this.txtCustomer_NMS = item.PARTNER_NAME;
                        break;
                }
    
                // } else {
                //     this.txtCustomer_CDS = item.PARTNER_ID;
                //     this.txtCustomer_Pk = item.PK;
                //     this.txtCustomer_NMS = item.PARTNER_NAME;
                // }
    
            },
            openTransactionTypeDialog() {
                this.$refs.transTypeDialog.dialogIsShow = true;
            },
            mappingTransType(item) {
                if (item) {
                    this.mstData.TRANS_TYPE_PK = item.trans.PK;
                    this.mstData.TR_TYPE = item.trans.TR_TYPE;
                    this.mstData.TR_TPNM = item.trans.TR_TPNM;
                }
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
                                    parent.children.splice(index, 1);
                                } else {
                                    parent.splice(index, 1);
                                }
                            }
                        }, {
                            childrenPath: "children",
                        }
                    );
                    // this.initBlank();
                }
            },
    
            getSearchParas(
                p_Crca_Pk,
                p_Vat_Tax,
                p_Desc_AR,
                p_Local_Desc_AR,
                p_Account_Pk,
                p_Account_CD,
                p_Account_NM,
                p_tran_cr_pk,
                p_tran_cr_cd,
                p_tran_cr_nm,
                p_trans_rate,
                p_bk_rate,
                p_Trans_Ccy,
                p_Status,
                p_EiStatus,
                p_Invoice_Type,
                p_Tco_Company,
                p_Customer_pk,
                p_Customer_Nm,
                p_Trans_DT,
                p_Biz_Place,
            ) {
                let paras = [
                    p_Crca_Pk,
                    p_Vat_Tax,
                    p_Desc_AR,
                    p_Local_Desc_AR,
                    p_Account_Pk,
                    p_Account_CD,
                    p_Account_NM,
                    p_tran_cr_pk,
                    p_tran_cr_cd,
                    p_tran_cr_nm,
                    p_trans_rate,
                    p_bk_rate,
                    p_Trans_Ccy,
                    p_Status,
                    p_EiStatus,
                    p_Invoice_Type,
                    p_Tco_Company,
                    p_Customer_pk,
                    p_Customer_Nm,
                    p_Trans_DT,
                    p_Biz_Place,
    
                ];
                return paras;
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
                //this.getListCodes();
                this.buttonStatus();
                this.btnConfirm = true;
                this.paras = this.getSearchParas(
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    ""
                );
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
                    "CUSTOMER_OFF_PK",
                    "BK_RATE",
                    "TR_CCY",
                    "TR_RATE",
                    "TAC_ABACCTCODE_PK",
                    "SERIAL_NO",
                    "INVOICE_NO",
                    "DECLARE_DT",
                    "DECLARE_NO",
                    "TAKEIN_DATE", 
                    "MAT_DUEDT_EXP",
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
                    CUSTOMER_OFF_PK: "",
                    CUSTOMER_OFF_CD: "",
                    CUSTOMER_OFF_NM: "",
                    TAKEIN_DATE: new Date().toISOString().substr(0, 10),
                    MAT_DUEDT_EXP: "",
                    DUE_DATE: new Date().toISOString().substr(0, 10),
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
                };
            },
            buttonStatus() {
                if (this.mstData.TR_STATUS === "1") {
                    this.btnAddMaster = false;
                    this.btnSaveMaster = false;
                    this.btnDeleteMaster = false;
                    if (this.mstData.INVOICE_FORM_SYMBOL === "E" || this.mstData.INVOICE_FORM_SYMBOL === "C") {
                        this.btnConfirm = true;
                    } else {
                        this.btnConfirm = false;
                    }
                    this.btnCancel = true;
                    this.btnReplace = true;
                    this.btnPrint = true;
                    this.btnCopy = true;
                } else if (this.mstData.TR_STATUS === "2") {
                    this.btnAddMaster = false;
                    this.btnSaveMaster = true;
                    this.btnDeleteMaster = true;
                    this.btnConfirm = true;
                    if (this.mstData.INVOICE_FORM_SYMBOL === "E" || this.mstData.INVOICE_FORM_SYMBOL === "C") {
                        this.btnCancel = true;
                    } else {
                        this.btnCancel = false;
                    }
                    this.btnReplace = true;
                    this.btnPrint = true;
                    this.btnCopy = false;
                } else if (this.mstData.TR_STATUS === "0") {
                    this.btnAddMaster = false;
                    this.btnSaveMaster = true;
                    this.btnDeleteMaster = true;
                    this.btnConfirm = true;
                    this.btnCancel = true;
                    this.btnReplace = true;
                    this.btnPrint = false;
                    this.btnCopy = true;
                } else if (this.mstData.TR_STATUS === "3") {
                    this.btnAddMaster = false;
                    this.btnSaveMaster = true;
                    this.btnDeleteMaster = true;
                    this.btnConfirm = true;
                    this.btnCancel = true;
                    this.btnReplace = false;
                    this.btnPrint = true;
                    this.btnCopy = true;
                } else if (this.mstData.TR_STATUS === "9") {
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
                    this.btnCopy = true;
                }
            },
            validateData(iCase) {
                switch (iCase) {
                    case "Master":
                        if (this.mstData.AUTO_YN == "N" && !this.mstData.VOUCHERNO) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_voucher_no"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (
                            this.mstData.CONSIGNOR_PK == "" ||
                            this.mstData.CONSIGNOR_PK == null
                        ) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_consignor_pk"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (this.mstData.BK_RATE == "" || this.mstData.BK_RATE == null) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_bk_rate"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (this.mstData.TR_CCY == "" || this.mstData.TR_CCY == null) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_tr_ccy"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (this.mstData.TR_RATE == "" || this.mstData.TR_RATE == null) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_tr_rate"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (
                            this.mstData.TRANS_TYPE_PK == "" ||
                            this.mstData.TRANS_TYPE_PK == null
                        ) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_tr_type_pk"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (this.mstData.REMARK == "" || this.mstData.REMARK == null) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_remark"),
                                "",
                                4000
                            );
                            return false;
                        }
    
                        if (this.mstData.REMARK2 == "" || this.mstData.REMARK2 == null) {
                            this.showNotification(
                                "danger",
                                this.$t("please_input_remark2"),
                                "",
                                4000
                            );
                            return false;
                        }
                        if (this.mstData.INVOICE_FORM_SYMBOL !== "E" && this.mstData.INVOICE_FORM_SYMBOL !== "C") {
                            //console.log(this.mstData.INVOICE_FORM_SYMBOL);
                            if (
                                this.mstData.INVOICE_NO == "" &&
                                this.mstData.INVOICE_NO == null
                            ) {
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
                const time = new Date();
                this.mstData._rowstatus = "i";
                this.mstData.PK = "";
                this.mstData.TR_DATE = moment(String(time)).format("YYYYMMDD");
                this.mstData.TR_TYPE_S = "DO";
                this.mstData.INVOICE_DATE = moment(String(time)).format("YYYYMMDD");
                this.mstData.CONSIGNOR_PK = "";
                this.mstData.CONSIGNOR_CD = "";
                this.mstData.CONSIGNOR_NM = "";
                this.mstData.IMPORTER_PK = "";
                this.mstData.IMPORTER_CD = "";
                this.mstData.IMPORTER_NM = "";
                this.mstData.COLLECTION_PK = "";
                this.mstData.COLLECTION_CD = "";
                this.mstData.COLLECTION_NM = "";
                this.mstData.VOUCHERNO = "";
                this.mstData.BUYER_NAME = "";
                this.mstData.SEQ = "";
                this.mstData.TR_STATUS = "1";
                this.mstData.BUYER_ADDR1 = "";
                this.mstData.INVOICE_NO = "";
                this.mstData.ADDR1 = "";
                this.mstData.ADDR2 = "";
                this.mstData.ADDR3 = "";
                this.mstData.VAT_RATE = "10";
                this.mstData.TAX_CODE = "";
                this.mstData.BANK_ACCOUNT = "";
                this.mstData.EI_STATUS = "0";
                this.mstData.REMARK = "";
                this.mstData.TR_CCY = "VND"
                this.mstData.TR_RATE = "1";
                this.mstData.REMARK2 = "";
                this.mstData.TOT_NET_TR_AMT = "0";
                this.mstData.TOT_NET_BK_AMT = "0";
                this.mstData.TOT_VAT_TR_AMT = "0";
                this.mstData.TOT_VAT_BK_AMT = "0";
                this.mstData.TOTAL_TR = "0";
                this.mstData.TOTAL_BK = "0";
                //this.mstData.ORDER_CCY = "VND"
                this.mstData.ORDER_TRRATE = "1";
                this.mstData.INVOICE_TYPE = "0";
                this.mstData.DECLARE_DT = moment(String(time)).format("YYYYMMDD");
                this.mstData.DECLARE_NO = "";
                this.mstData.CUSTOMER_OFF_PK = "";
                this.mstData.CUSTOMER_OFF_CD = "";
                this.mstData.CUSTOMER_OFF_NM = "";
                this.mstData.TAKEIN_DATE     = moment(String(time)).format("YYYYMMDD");
                this.mstData.MAT_DUEDT_EXP   = "";
                this.mstData.DUE_DATE = moment(String(time)).format("YYYYMMDD");
                this.mstData.CONTRACT_NO = "";
                this.mstData.AUTO_YN = "Y";
                this.mstData.RECV_PERSON = "";
                //this.mstData.BK_CCY = "VND"
                this.mstData.BK_RATE = "1";
                //this.mstData.VAT_CCY = "VND"
                this.mstData.TEI_CUSTOMER_PK = "";
                this.mstData.EI_REMARK = "";
                this.mstData.TCO_BSUSER_PK = "";
                this.mstData.TAC_ABPL_PK = "";
                this.mstData.TCO_DEPT_PK = "";
                this.txtExchange_Rate = "1";
                this.mstData.TEI_COMPANY_PK = "";
                this.getGetRate();
                this.getCommonInit();
            },
            markDeleteItems() {
                this.$refs[this.selectedTab].markDeleteItems();
            },
            async getCommonInit() {
                const dso_acnt_code_ar = {
                    type: "list",
                    selpro: "ac_sel_6060010_acnt_code_ar",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TR_TYPE_S],
                };
                let res_data = await this._dsoCall(
                    dso_acnt_code_ar,
                    "select",
                    false
                );
                if (res_data.length > 0) {
                    this.mstData.TRANS_TYPE_PK = res_data[0].TRANS_TYPE_PK;
                    this.mstData.TR_TYPE = res_data[0].TRANS_TYPE_CD;
                    this.mstData.TR_TPNM = res_data[0].TRANS_TYPE_NM;
                    this.mstData.TAC_ABACCTCODE_PK = res_data[0].ACCOUNT_PK;
                    this.mstData.AC_CD = res_data[0].ACCOUNT_CD;
                    this.mstData.AC_NM = res_data[0].ACCOUNT_NM;
                    this.txtTRANS_CR_CD = res_data[0].TRANS_CR_CD;
                    this.txtTRANS_CR_PK = res_data[0].TRANS_CR_PK;
                    this.txtTRANS_CR_NM = res_data[0].TRANS_CR_NM;
                    this.txtTRANS_DR_CD = res_data[0].TRANS_DR_CD;
                    this.txtTRANS_DR_PK = res_data[0].TRANS_DR_PK;
                    this.txtTRANS_DR_NM = res_data[0].TRANS_DR_NM;
                    this.txtTRANS_VAT_CD = res_data[0].TRANS_VAT_CD;
                    this.txtTRANS_VAT_PK = res_data[0].TRANS_VAT_PK;
                    this.txtTRANS_VAT_NM = res_data[0].TRANS_VAT_NM;
                    this.txtVAT_CALC = res_data[0].VAT_CALC;
                    this.txtTRANSTP_COST_CD = res_data[0].TRANSTP_COST_CD;
                    this.txtTRANSTP_AR_NM_COST = res_data[0].TRANSTP_AR_NM_COST;
                    this.txtTRANSTP_AR_PK_COST = res_data[0].TRANSTP_AR_PK_COST;
                    this.txtSAMPLE_ACC_PK = res_data[0].SAMPLE_ACC_PK;
                    this.txtSAMPLE_ACC_CD = res_data[0].SAMPLE_ACC_CD;
                    this.txtSAMPLE_ACC_NM = res_data[0].SAMPLE_ACC_NM;
                }    
    
    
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
                this.mstData.TOT_NET_TR_AMT = this._formatNumber(
                    this.mstData.TOT_NET_TR_AMT,
                    0
                );
                this.mstData.TOT_NET_BK_AMT = this._formatNumber(
                    this.mstData.TOT_NET_BK_AMT,
                    0
                );
                this.mstData.TOT_VAT_TR_AMT = this._formatNumber(
                    this.mstData.TOT_VAT_TR_AMT,
                    0
                );
                this.mstData.TOT_VAT_BK_AMT = this._formatNumber(
                    this.mstData.TOT_VAT_BK_AMT,
                    0
                );
                this.mstData.TOTAL_TR = this._formatNumber(this.mstData.TOTAL_TR, 0);
                this.mstData.TOTAL_BK = this._formatNumber(this.mstData.TOTAL_BK, 0);
            },
            async onChangRate() {
                await this.getGetRate();    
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
                                this.mstData.TCO_COMPANY_PK,
                                this.mstData.CONSIGNOR_PK,
                                this.mstData.CONSIGNOR_CD,
                                this.mstData.TR_DATE,
                                this.mstData.TCO_BUSPLACE_PK
                            );        
            },
            onChangeVAT(){
                //console.log(this.mstData.VAT_RATE);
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
                                this.mstData.TCO_COMPANY_PK,
                                this.mstData.CONSIGNOR_PK,
                                this.mstData.CONSIGNOR_CD,
                                this.mstData.TR_DATE,
                                this.mstData.TCO_BUSPLACE_PK
                            );
            },
            onChangRateTR(){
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
                                this.mstData.TCO_COMPANY_PK,
                                this.mstData.CONSIGNOR_PK,
                                this.mstData.CONSIGNOR_CD,
                                this.mstData.TR_DATE,
                                this.mstData.TCO_BUSPLACE_PK
                            );
            },
            onChangeAuto() {
                if (this.mstData.AUTO_YN == "Y") {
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
    
                const dso_rate_ei = {
                    type: "list",
                    selpro: "AC_GET_RATE_EI",
                    para: [ this.mstData.TCO_COMPANY_PK,
                            this.mstData.TR_CCY,
                            this.mstData.TR_DATE],
                };
                const rows = await this._dsoCall(dso_rate_ei, "select", false);
                if (rows.length > 0) {
                    this.mstData.TR_RATE = rows[0].TR_RATE;
                    this.mstData.BK_RATE = rows[0].BK_RATE;
    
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
                                this.mstData.TCO_COMPANY_PK,
                                this.mstData.CONSIGNOR_PK,
                                this.mstData.CONSIGNOR_CD,
                                this.mstData.TR_DATE,
                                this.mstData.TCO_BUSPLACE_PK
                            );
                   
                } 
            },
            async getCompanyList() {
                const dso = {
                    type: "list",
                    selpro: "SYS_SEL_LIST_COMPANY",
                    para: [this.user.PK],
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
                const dso = {
                    type: "list",
                    selpro: "AC_SEL_6060010_AMOUNT_M",
                    para: [p_Crca_Pk],
                };
                const rows = await this._dsoCall(dso, "select", false);
                if (rows.length > 0) {
                    if(this.mstData.TR_CCY === 'VND')
                    {
                        this.mstData.TOT_NET_TR_AMT = this._formatNumber(rows[0].TOT_NET_TR_AMT,0);
                        this.mstData.TOT_NET_BK_AMT = this._formatNumber(rows[0].TOT_NET_BK_AMT,0);
                        this.mstData.TOT_VAT_TR_AMT = this._formatNumber(rows[0].TOT_VAT_TR_AMT,0);
                        this.mstData.TOT_VAT_BK_AMT = this._formatNumber(rows[0].TOT_VAT_BK_AMT,0);
                        this.mstData.TOTAL_TR = this._formatNumber(rows[0].TOTAL_TR, 0);
                        this.mstData.TOTAL_BK = this._formatNumber(rows[0].TOTAL_BK, 0);
                    }else
                    {
                        this.mstData.TOT_NET_TR_AMT = this._formatNumber(rows[0].TOT_NET_TR_AMT,2);
                        this.mstData.TOT_NET_BK_AMT = this._formatNumber(rows[0].TOT_NET_BK_AMT,0);
                        this.mstData.TOT_VAT_TR_AMT = this._formatNumber(rows[0].TOT_VAT_TR_AMT,2);
                        this.mstData.TOT_VAT_BK_AMT = this._formatNumber(rows[0].TOT_VAT_BK_AMT,0);
                        this.mstData.TOTAL_TR = this._formatNumber(rows[0].TOTAL_TR, 2);
                        this.mstData.TOTAL_BK = this._formatNumber(rows[0].TOTAL_BK, 0);
                    }
                }                        
    
            },
            async searchMaster(p_tac_hgtrh_pk) {
                const dso = {
                    type: "control",
                    selpro: "AC_SEL_6060056_TAC_CRCA_NC",
                    para: [p_tac_hgtrh_pk],
                };
                let row = await this._dsoCall(dso, "select", false);
                if (row) {
                    this.mstData = {
                        ...row,
                    };
                    //this.calculateAmount(p_tac_hgtrh_pk);pm2 s
                    setTimeout(()=>{
                        this.calculateAmount(this.mstData.PK);
                    },20);  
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
                        this.mstData.TCO_COMPANY_PK,
                        this.mstData.CONSIGNOR_PK,
                        this.mstData.CONSIGNOR_CD,
                        this.mstData.TR_DATE,
                        this.mstData.TCO_BUSPLACE_PK
                    );
                }
            },
            onSelectionChanged({
                selectedRowKeys
            }) {
                this.selectList = selectedRowKeys;
            },
            onConfirmM() {
                this.confirm();
            },
            async confirm() {
                //console.log(this.selectList);
                this.listTacCrcaPK = "";
                for (let i = 0; i < this.selectList.length; i++) {
                    if ((this.selectList[i].INVOICE_FORM_SYMBOL == "E" &&  this.selectList[i].EI_STATUS == "Issued" && this.selectList[i].TR_STATUS == "E.Invoice") || (this.selectList[i].INVOICE_FORM_SYMBOL == "C" &&  this.selectList[i].EI_STATUS == "Issued" && this.selectList[i].TR_STATUS == "E.Invoice") ) 
                    {
                        this.listTacCrcaPK += this.selectList[i].PK + ",";
                    } else if (
                        this.selectList[i].INVOICE_FORM_SYMBOL == "N" &&
                        this.selectList[i].TR_STATUS == "Saved"
                    ) {
                        this.listTacCrcaPK += this.selectList[i].PK + ",";
                    }
                }
                if (this.listTacCrcaPK !== "") {
                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6060010_CRCA_CONFIRM",
                        para: [this.listTacCrcaPK, this.selectList.length],
                    };
                    const result = await this._dsoCall(dso, "process", true);
                    if (result.length > 0) {
                        //this.mstData.PK = result[0].PK;
                        this.searchMaster(this.mstData.PK);
                    }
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
                if (this.validateData("Master")) {
                    this.saveMaster_M();
                }
            },
            OnChangeCompany() {
                this.onchangecompany();
            },
            OnChangeOrigin() {
                this.getCommonInit();
            },
            OnChangeBizPlace(){
                this.lstBizPlace = this.mstData.TCO_BUSPLACE_PK ;
                this.onchangeBizPlace();
            },
            // async onChangeTrDate(){
            //     const dso_formno_list = {
            //         type: "list",
            //         selpro: "AC_SEL_FORM_NO_NOCACHE",
            //         para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.TR_DATE],
            //     };
    
            //     this.formno_list = await this._dsoCall(dso_formno_list, "select", false);
            //     if (this.formno_list.length > 0) {
            //         this.mstData.FORM_NO = this.formno_list[0].FORM_NO_CODE;
            //         this.formno_list_all = [...this.formno_list];
            //         this.formno_list_all.unshift({
            //             FORM_NO_CODE: "ALL",
            //             FORM_NO_NAME: this.$t("all_select"),
            //             SERIAL_NO_CODE: "ALL",
            //             SERIAL_NO_NAME: this.$t("all_select"),
            //         });
            //         this.lstFrom_NoS = "ALL";
            //     }    
    
            //     const dso_serialno_list = {
            //         type: "list",
            //         selpro: "AC_SEL_SERIAL_NO_NOCACHE",
            //         para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.FORM_NO, this.mstData.TR_DATE],
            //     };
    
            //     this.serialno_list = await this._dsoCall(dso_serialno_list, "select", false);
            //     if (this.serialno_list.length > 0) {
            //         this.mstData.SERIAL_NO = this.serialno_list[0].SERIAL_NO_CODE;
            //         this.serialno_list_all = [...this.serialno_list];
            //         this.serialno_list_all.unshift({
            //             FORM_NO_CODE: "ALL",
            //             FORM_NO_NAME: this.$t("all_select"),
            //             SERIAL_NO_CODE: "ALL",
            //             SERIAL_NO_NAME: this.$t("all_select"),
            //         });
            //         this.lstSerial_NoS = "ALL";
            //     }
            // },
           
            async onchangeBizPlace()
            {
                const dso_formno_list = {
                    type: "list",
                    selpro: "AC_SEL_FORM_NO_NOCACHE",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.TR_DATE],
                };
    
                this.formno_list = await this._dsoCall(dso_formno_list, "select", false);
                if (this.formno_list.length > 0) {
                    this.mstData.FORM_NO = this.formno_list[0].FORM_NO_CODE;
                    this.formno_list_all = [...this.formno_list];
                    this.formno_list_all.unshift({
                        FORM_NO_CODE: "ALL",
                        FORM_NO_NAME: this.$t("all_select"),
                        SERIAL_NO_CODE: "ALL",
                        SERIAL_NO_NAME: this.$t("all_select"),
                    });
                    this.lstFrom_NoS = "ALL";
                }    
    
                const dso_serialno_list = {
                    type: "list",
                    selpro: "AC_SEL_SERIAL_NO_NOCACHE",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.FORM_NO, this.mstData.TR_DATE],
                };
    
                this.serialno_list = await this._dsoCall(dso_serialno_list, "select", false);
                if (this.serialno_list.length > 0) {
                    this.mstData.SERIAL_NO = this.serialno_list[0].SERIAL_NO_CODE;
                    this.serialno_list_all = [...this.serialno_list];
                    this.serialno_list_all.unshift({
                        FORM_NO_CODE: "ALL",
                        FORM_NO_NAME: this.$t("all_select"),
                        SERIAL_NO_CODE: "ALL",
                        SERIAL_NO_NAME: this.$t("all_select"),
                    });
                    this.lstSerial_NoS = "ALL";
                }
    
    
                const dso_vatrate_list = {
                    type: "list",
                    selpro: "AC_GET_VAT_EI",
                    para: [this.mstData.TCO_COMPANY_PK, "ACCR0110"],
                };
                this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
                this.mstData.VAT_RATE = "10"; //this.vatTaxList[0].PK
    
                const parentCodes = [
                    "ACBG0010",
                    "ACAB0110",
                    "GFQC0026",
                    "CODC0120",
                    "ACBG0130",
                    "ACEI0020",
                    "ACEI0010",
                    "EACAB080",
                    "ACBG0181",
                ];
    
               
                const dso = {
                        type: "list",
                        updpro: "ac_sel_voucher_type",
                        para: [this.mstData.TCO_COMPANY_PK,
                        "ACBG0130",
                        "AR"],
                    };
                    this.voucherTypeList = await this._dsoCall(dso, "process", false);
                    if (this.voucherTypeList.length > 0) {
                    this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
                }
    
                const dso1 = {
                        type: "list",
                        updpro: "ac_sel_einvoice_type",
                        para: [ this.mstData.TCO_COMPANY_PK,
                                this.mstData.TCO_BUSPLACE_PK, //this.lstBizPlace,
                                "Y",
                                "Y"],
                    };
                    this.typeInvoiceList = await this._dsoCall(dso1, "process", false);
                    if (this.typeInvoiceList.length > 0) {
                        this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
                        this.lsyInvoice_Form_Symbol = this.typeInvoiceList[0].CODE; 
                }  
                this.getCommonInit();
    
                this.getGetRate();
            },
            async onchangecompany() {
                this.bizPlaceList = [];
                const dso_bizplace_list = {
                    type: "list",
                    selpro: "SYS_SEL_BIZ_PLACE_V2",
                    para: [this.mstData.TCO_COMPANY_PK, this.user.PK],
                };
                this.bizPlaceList = await this._dsoCall(
                    dso_bizplace_list,
                    "select",
                    false
                );
                if (this.bizPlaceList.length > 0) {
                    this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
                    this.bizPlaceListS = this.bizPlaceList;
                    this.lstBizPlace = this.bizPlaceListS[0].PK;
                }
    
                ////////////////////////////////////////////
    
                const dso_formno_list = {
                    type: "list",
                    selpro: "AC_SEL_FORM_NO_NOCACHE",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.TR_DATE],
                };
    
                this.formno_list = await this._dsoCall(dso_formno_list, "select", false);
                if (this.formno_list.length > 0) {
                    this.mstData.FORM_NO = this.formno_list[0].FORM_NO_CODE;
                    this.formno_list_all = [...this.formno_list];
                    this.formno_list_all.unshift({
                        FORM_NO_CODE: "ALL",
                        FORM_NO_NAME: this.$t("all_select"),
                        SERIAL_NO_CODE: "ALL",
                        SERIAL_NO_NAME: this.$t("all_select"),
                    });
                    this.lstFrom_NoS = "ALL";
                }    
    
                const dso_serialno_list = {
                    type: "list",
                    selpro: "AC_SEL_SERIAL_NO_NOCACHE",
                    para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.FORM_NO, this.mstData.TR_DATE],
                };
    
                this.serialno_list = await this._dsoCall(dso_serialno_list, "select", false);
                if (this.serialno_list.length > 0) {
                    this.mstData.SERIAL_NO = this.serialno_list[0].SERIAL_NO_CODE;
                    this.serialno_list_all = [...this.serialno_list];
                    this.serialno_list_all.unshift({
                        FORM_NO_CODE: "ALL",
                        FORM_NO_NAME: this.$t("all_select"),
                        SERIAL_NO_CODE: "ALL",
                        SERIAL_NO_NAME: this.$t("all_select"),
                    });
                    this.lstSerial_NoS = "ALL";
                }
    
    
                const dso_vatrate_list = {
                    type: "list",
                    selpro: "AC_GET_VAT_EI",
                    para: [this.mstData.TCO_COMPANY_PK, "ACCR0110"],
                };
                this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
                this.mstData.VAT_RATE = "10"; //this.vatTaxList[0].PK
    
                const parentCodes = [
                    "ACBG0010",
                    "ACAB0110",
                    "GFQC0026",
                    "CODC0120",
                    "ACBG0130",
                    "ACEI0020",
                    "ACEI0010",
                    "EACAB080",
                    "ACBG0181",
                ];
    
               
                const dso = {
                        type: "list",
                        updpro: "ac_sel_voucher_type",
                        para: [this.mstData.TCO_COMPANY_PK,
                        "ACBG0130",
                        "AR"],
                    };
                    this.voucherTypeList = await this._dsoCall(dso, "process", false);
                    if (this.voucherTypeList.length > 0) {
                    this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
                }
    
                const dso1 = {
                        type: "list",
                        updpro: "ac_sel_einvoice_type",
                        para: [ this.mstData.TCO_COMPANY_PK,
                                this.mstData.TCO_BUSPLACE_PK, //this.lstBizPlace,
                                "Y",
                                "Y"],
                    };
                    this.typeInvoiceList = await this._dsoCall(dso1, "process", false);
                    if (this.typeInvoiceList.length > 0) {
                        this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
                        this.lsyInvoice_Form_Symbol = this.typeInvoiceList[0].CODE; 
                }   
                this.getCommonInit();
    
                this.getGetRate();
            },
    
            async cancel() {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6060010_CRCA_CANCEL",
                    para: [this.mstData.PK, this.txtCause_Cancel],
                };
                const result = await this._dsoCall(dso, "process", true);
    
                this.getSearchParas(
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
                    this.mstData.TCO_COMPANY_PK,
                    this.mstData.CONSIGNOR_PK,
                    this.mstData.CONSIGNOR_CD
                );
                if (result.length > 0) {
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
                    selpro: "AC_SEL_6060056_TAC_CRCA_NC",
                    updpro: "AC_UPD_6060056_TAC_CRCA",
                    para: [this.mstData.PK],
                    elname: this.mstPara,
                    data: this.mstData,
                };
                let row = await this._dsoCall(dso, "update", true);
                if (row) {
                    this.mstData = {
                        ...row,
                    };
                    setTimeout(()=>{
                        this.calculateAmount(this.mstData.PK);
                    },20);   
                    this.onAmountBook();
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
                        this.mstData.TCO_COMPANY_PK,
                        this.mstData.CONSIGNOR_PK,
                        this.mstData.CONSIGNOR_CD
                    );
                }
            },
            async searchDataGrid() {
                let pa = [];
                pa = [
                    this.mstData.TCO_COMPANY_PK,
                    this.fromDate.replace("-", "").replace("-", ""),
                    this.toDate.replace("-", "").replace("-", ""),
                    this.lstSlip_StatusS,
                    this.txtVoucher_NoS,
                    this.txtInv_NoS,
                    this.txtSeqS,
                    this.txtCustomer_Pk,
                    this.lstSerial_NoS,
                    this.lstFrom_NoS,
                    this.lstBizPlace,
                ];
                const dso = {
                    type: "grid",
                    selpro: "AC_SEL_6060056_CRCA_LST_NC",
                    para: pa,
                };
                this.dxg_gridSearch = await this._dsoCall(dso, "select", false);
            },
            returnData(data) {
                console.log(data);
                if(data.RESEARCH_YN == "Y")
                {
                    this.searchMaster(data.PK);
                }else
                {
                    if(this.mstData.TR_CCY === 'VND')
                    {
                        this.mstData.TOT_NET_TR_AMT = this._formatNumber(data.TRAN_AMT,0);
                        this.mstData.TOT_NET_BK_AMT = this._formatNumber(data.BOOK_ANT,0);
                        this.mstData.TOT_VAT_TR_AMT = this._formatNumber(data.TOT_VAT_TRAN_AMT,0);
                        this.mstData.TOT_VAT_BK_AMT = this._formatNumber(data.TOT_VAT_BOOK_AMT,0);
                        this.mstData.TOTAL_TR = this._formatNumber(data.TOT_TRAN_AMT, 0);
                        this.mstData.TOTAL_BK = this._formatNumber(data.TOT_BOOK_ANT, 0);
                    }else
                    {
                        this.mstData.TOT_NET_TR_AMT = this._formatNumber(data.TRAN_AMT,2);
                        this.mstData.TOT_NET_BK_AMT = this._formatNumber(data.BOOK_ANT,0);
                        this.mstData.TOT_VAT_TR_AMT = this._formatNumber(data.TOT_VAT_TRAN_AMT,2);
                        this.mstData.TOT_VAT_BK_AMT = this._formatNumber(data.TOT_VAT_BOOK_AMT,0);
                        this.mstData.TOTAL_TR = this._formatNumber(data.TOT_TRAN_AMT, 2);
                        this.mstData.TOTAL_BK = this._formatNumber(data.TOT_BOOK_ANT, 0);
                    }
                }
                
            },
            onCopy() {
                this.copy();
            },
            async copy() {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6060010_COPY",
                    para: [this.mstData.PK, "1"],
                };
                const result = await this._dsoCall(dso, "process", true);
                this.getSearchParas(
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
                    this.mstData.TCO_COMPANY_PK,
                    this.mstData.CONSIGNOR_PK,
                    this.mstData.CONSIGNOR_CD
                );
                //console.log(result);
                if (result.length > 0) {
                    this.mstData.PK = result[0].PK;
                    this.searchMaster(this.mstData.PK);
                }
            },
            onReplicate() {
                this.replace();
            },
            async replace() {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6060010_REPLCATE",
                    para: [this.mstData.PK, "1"],
                };
                const result = await this._dsoCall(dso, "process", true);
                this.getSearchParas(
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
                    this.mstData.TCO_COMPANY_PK,
                    this.mstData.CONSIGNOR_PK,
                    this.mstData.CONSIGNOR_CD
                );
                //console.log(result);
                if (result.length > 0) {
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
            async exportReport(obj) {
                switch (obj) {
                    case "EXCEL":
                        if (this.lstReport_Type === "3") {
                            const data_seach = [{
                                P_RPT_ID: "rpt6030010",
                                P_RPT_URL: "report/60/30",
                                P_RPT_FILE: "rpt_6030010_ACC_SLIP",
                                P_COMPANY: this.mstData.TCO_COMPANY_PK,
                                P_SEQ: this.mstData.SEQ,
                                P_BOOK_CCY: this.mstData.TR_CCY,
                            }, ];
                            var file_nm =
                                "rpt_6030010_ACC_SLIP" + "_" + this.user.USER_ID + ".xlsx";
                            var url_path = "report/rpt6030010/rpt_6030010_ACC_SLIP";
                            try {
                                const result = await this.$axios.$get(url_path, {
                                    responseType: "blob",
                                    params: {
                                        para: data_seach,
                                    },
                                });
                                if (result) {
                                    this._ExcelSaveAs(result, file_nm);
                                } else {
                                    this.showNotification(
                                        "danger",
                                        this.$t("fail_to_export_report"),
                                        "",
                                        4000
                                    );
                                }
                            } catch (e) {
                                this.showNotification("danger", e.message, "", 4000);
                            }
                        } else {
                            //if ( this.mstData.EI_STATUS === "0" &&   this.mstData.TR_STATUS === "1") {
                                const data_seach = [{
                                    P_RPT_ID: "rpt6060010",
                                    P_RPT_URL: "report/60/60",
                                    P_RPT_FILE: "rpt_6060010_Draft",
                                    P_COMPANY: this.mstData.TCO_COMPANY_PK,
                                    P_M_PK: this.mstData.PK,
                                    P_BOOK_CCY: this.mstData.TR_CCY,
                                    P_FILE_TYPE: ".xlsx",
                                    P_TEI_COMPANY_PK : this.mstData.TEI_COMPANY_PK
                                }, ];
                                var file_nm =
                                    "rpt_6060010_Draft" + "_" + this.user.USER_ID + ".xlsx";
                                var url_path = "/report/rpt6060010/onEinvoiceDraft";
                                try {
                                    const result = await this.$axios.$get(url_path, {
                                        responseType: "blob",
                                        params: {
                                            para: data_seach,
                                        },
                                    });
                                    if (result) {
                                        this._ExcelSaveAs(result, file_nm);
                                    } else {
                                        this.showNotification(
                                            "danger",
                                            this.$t("fail_to_export_report"),
                                            "",
                                            4000
                                        );
                                    }
                                } catch (e) {
                                    this.showNotification("danger", e.message, "", 4000);
                                }
                            //}
                        }
                        break;
    
                    case "PDF":
                        if (this.lstReport_Type === "3") {
                            const data_seach = [{
                                P_RPT_ID: "rpt6030010",
                                P_RPT_URL: "report/60/30",
                                P_RPT_FILE: "rpt_6030010_ACC_SLIP",
                                P_COMPANY: this.mstData.TCO_COMPANY_PK,
                                P_SEQ: this.mstData.SEQ,
                                P_BOOK_CCY: this.mstData.TR_CCY,
                                P_FILE_TYPE: ".pdf",
                                P_TEI_COMPANY_PK : this.mstData.TEI_COMPANY_PK
                            }, ];
                            var file_nm =
                                "rpt_6030010_ACC_SLIP" + "_" + this.user.USER_ID + ".pdf";
                            var url_path = "report/rpt6030010/rpt_6030010_ACC_SLIP";
                            try {
                                const result = await this.$axios.$get(url_path, {
                                    responseType: "blob",
                                    params: {
                                        para: data_seach,
                                    },
                                });
                                if (result) {
                                    this._ExcelSaveAs(result, file_nm);
                                } else {
                                    this.showNotification(
                                        "danger",
                                        this.$t("fail_to_export_report"),
                                        "",
                                        4000
                                    );
                                }
                            } catch (e) {
                                this.showNotification("danger", e.message, "", 4000);
                            }
                        } else {
                            //if ( this.mstData.EI_STATUS === "0" && this.mstData.TR_STATUS === "1" ) {
                                const data_seach = [{
                                    P_RPT_ID: "rpt6060010",
                                    P_RPT_URL: "report/60/60",
                                    P_RPT_FILE: "rpt_6060010_Draft",
                                    P_COMPANY: this.mstData.TCO_COMPANY_PK,
                                    P_M_PK: this.mstData.PK,
                                    P_BOOK_CCY: this.mstData.TR_CCY,
                                    P_FILE_TYPE: ".pdf",
                                    P_TEI_COMPANY_PK : this.mstData.TEI_COMPANY_PK
                                    
                                }, ];
                                var file_nm =
                                    "rpt_6060010_Draft" + "_" + this.user.USER_ID + ".pdf";
                                var url_path = "/report/rpt6060010/onEinvoiceDraft";
                                try {
                                    const result = await this.$axios.$get(url_path, {
                                        responseType: "blob",
                                        params: {
                                            para: data_seach,
                                        },
                                    });
                                    if (result) {
                                        this._ExcelSaveAs(result, file_nm);
                                    } else {
                                        this.showNotification(
                                            "danger",
                                            this.$t("fail_to_export_report"),
                                            "",
                                            4000
                                        );
                                    }
                                } catch (e) {
                                    this.showNotification("danger", e.message, "", 4000);
                                }
                            //}
                        }
                        break;
                }
            },
        },
    };
    </script>
    
    <style>
    .v-text-field.v-text-field--solo .v-input__control {
        min-height: 10px;
    }
    
    .v-select__selections {
        min-height: 10px;
    }
    </style>
    