<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <!-- Left Side  -->
      <v-col class="px-0" v-show="showLeft" :cols="leftCols">
        <v-card tile :style="`overflow-y: scroll;`" v-resize="onResize">
          <v-container fluid class="pt-0">
            <!-- Search Panel -->
            <v-row dense align="center" justify="center">
              <v-col lg="12" cols="12" class="py-3"></v-col>
              <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                    <datePicker
                      :label="$t('month')"
                      :type="'month'"
                      @returnValue="month = $event"
                    ></datePicker>
                  </v-col>
              <v-col lg="5" cols="12" class="py-1">
                <datePicker
                  :label="$t('fromdate')"
                  :inputValue="fromDate"
                  :defaultType="'startOfMonth'"
                  @returnValue="fromDate = $event"
                >
                </datePicker>
              </v-col>
              <v-col lg="5" cols="12" class="py-1">
                <datePicker
                  :inputValue="toDate"
                  :defaultType="'endOfMonth'"
                  :label="$t('to_date')"
                  @returnValue="toDate = $event"
                >
                </datePicker>
              </v-col>

              <v-col lg="6" cols="12" class="py-1">
                <v-select
                  dense
                  cache-items
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('slip_status')"
                  :items="slipStatusListS"
                  v-model="lstSlip_StatusS" 
                ></v-select>
              </v-col>
              <v-col lg="6" cols="12" class="py-2">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('voucher_no')"
                  v-model="txtVoucher_NoS"
                ></v-text-field>
              </v-col>
              <v-col lg="6" cols="12" class="py-2">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('inv_no')"
                  v-model="txtInv_NoS"
                ></v-text-field>
              </v-col>
              <v-col lg="6" cols="12" class="py-2">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('seq')"
                  v-model="txtSeqS"
                ></v-text-field>
              </v-col>
              <v-col lg="3" cols="12" class="py-2">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('customer_code')"
                  v-model="txtCustomer_CDS"
                ></v-text-field>
                <v-text-field
                  v-show="false"
                  :label="$t('customer_code')"
                  v-model="txtCustomer_Pk"
                ></v-text-field>
              </v-col>
              <v-col lg="9" cols="12" class="py-1">
                <v-text-field
                  dense
                  hide-details
                  readonly
                  :label="$t('customer_name')"
                  @dblclick="openPartnerDialogS"
                  v-model="txtCustomer_NMS"
                ></v-text-field>
              </v-col>
              
              <v-col lg="12" cols="12" class="py-1">
                <v-select
                  dense
                  cache-items
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('biz_place')"
                  :items="bizPlaceListS"
                  v-model="lstBizPlace"
                ></v-select>
              </v-col>
              <v-col lg="4" cols="12" class="py-1">
                <v-btn
                  depressed
                  x-small
                  class="white--text mr-2"
                  :color="currentTheme"
                  @click="OnMakeAR"
                  v-show="false"
                  >{{ $t("on_make_ar") }} 
                  </v-btn
                >
              </v-col>
              <!-- <v-col lg="4" cols="12" class="py-1">
                <v-btn
                  depressed
                  x-small
                  class="white--text mr-2"
                  :color="currentTheme"
                  @click="OnCancelAR"
                  v-show="false"
                  >{{ $t("Canel_AR") }}</v-btn
                >
              </v-col> -->
              <v-col lg="4 " cols="12" class="py-1">
                <v-select
                  dense
                  cache-items
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('slip_type')"
                  :items="slipTypeList"
                  v-model="lstSlipType"
                ></v-select>
              </v-col>
              <v-col lg="4" cols="12" class="py-1">
                <div class="d-flex justify-end">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="search()" />
                </div>
              </v-col>
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                  <DxDataGrid
                    ref="gridSearch"
                    :data-source="dxg_gridSearch"
                    :column-auto-width="true"
                    column-resizing-mode="widget"
                    :allow-column-resizing="true"
                    :show-borders="true"
                    :show-row-lines="true"
                    :show-column-lines="true"
                    :hoverStateEnabled="true"
                    :selection="{ mode: 'single' }"
                    :focused-row-enabled="true"
                    :height="limitHeight_S"
                    key-expr="PK"
                    @selection-changed="onSelectionMaster"
                    :onSelectionChanged="onSelectionChanged"
                  >
                    <DxColumn
                      data-field="VOUCHERNO"
                      :caption="$t('voucher_no')"
                      :width="150"
                    ></DxColumn>
                    <DxColumn
                      data-field="SEQ"
                      :caption="$t('seq')"
                      :width="80"
                    ></DxColumn>
                    <DxColumn
                      data-field="TR_DATE"
                      :caption="$t('trans_date')"
                      :width="150"
                      dataType="date"
                      format="yyyy-MM-dd"
                      alignment="center"
                    ></DxColumn>
                    <DxColumn
                      data-field="INVOICE_NO"
                      :caption="$t('invoice_no')"
                    ></DxColumn>
                    <DxColumn
                      data-field="TOT_NET_BK_AMT"
                      :caption="$t('net_bk_amt')"
                      :calculate-cell-value="formatNetBKAmt"
                      alignment="right"
                    ></DxColumn>
                    <DxColumn
                      data-field="TOT_NET_TR_AMT"
                      :caption="$t('vat_tax_amt')"
                      :calculate-cell-value="formatNetTRAmt"
                      alignment="right"
                    ></DxColumn>
                    <DxColumn
                      data-field="TOT_VAT_TR_AMT"
                      :caption="$t('tax_amt')"
                      :calculate-cell-value="formatTaxAmt"
                      alignment="right"
                    ></DxColumn>
                    <DxColumn
                      data-field="PK"
                      :caption="$t('pk')"
                      :width="0"
                    ></DxColumn>
                    <DxColumn
                      data-field="PRINTED_YN"
                      :caption="$t('print_yn')"
                      alignment="center"
                    ></DxColumn>
                    <DxColumn
                      data-field="INVOICE_TYPE"
                      :caption="$t('invoice_type')"
                    ></DxColumn>
                    <DxColumn
                      data-field="EI_STATUS"
                      :caption="$t('ei_status')"
                    ></DxColumn>
                    <DxColumn
                      data-field="TR_STATUS"
                      :caption="$t('tr_status')"
                    ></DxColumn>
                    <DxSelection
                      mode="multiple"
                      selectAllMode="true"
                      :allow-select-all="true"
                      :show-selection-controls="true"
                    />
                  </DxDataGrid>
                </v-card>
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>

      <v-col class="px-0" :cols="rightCols">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pt-lg-1 pt-2 pb-0">
                <v-row dense align="center" justify="space-between">
                  <!-- Action Buttons -->
                  <v-col lg="1" cols="12" class="text-right">
                    <!-- Tongle -->
                    <div class="d-flex">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="toggleLeft"
                      >
                        <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
                        <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
                      </v-btn>
                    </div>
                  </v-col>
                  <v-col lg="11" cols="12" class="text-right">
                      <div class="d-flex justify-end">
                    <!-- Copy -->
                    <!-- <BaseButton
                      icon_type="sync"
                      :btn_text="$t('copy')"
                      :disabled="btnCopy"
                      @onclick="onCopy()"
                    /> -->

                    <!-- Confirm -->
                    <BaseButton
                      icon_type="confirm"
                      :btn_text="$t('confirm')"
                      :disabled="!btnConfirm"
                      @onclick="onConfirmM()"
                    />

                    <!-- Cancel -->
                    <BaseButton
                      icon_type="cancel"
                      :btn_text="$t('cancel')"
                      :disabled="!btnCancel"
                      @onclick="onCancel()"
                    />

                    <!-- Replace -->
                    <BaseButton
                      icon_type="sync"
                      :btn_text="$t('replicate')"
                      :disabled="!btnReplace"
                      @onclick="onReplicate()"
                    />

                    <!-- Add -->
                    <BaseButton
                      icon_type="add_new"
                      :btn_text="$t('btn_add')"
                      :disabled="!btnAddMaster"
                      @onclick="addNewMaster()"
                    />

                    <!-- Save -->
                    <BaseButton
                      icon_type="save"
                      :btn_text="$t('save')"
                      :disabled="!btnSaveMaster"
                      @onclick="saveMaster()"
                    />

                    <!-- Delete -->
                    <BaseButton
                      icon_type="delete"
                      :btn_text="$t('delete')"
                      :disabled="!btnDeleteMaster"
                      @onclick="openDeleteDialog()"
                    />

                    <!-- Report -->
                    <!-- <BaseButton
                      icon_type="print"
                      :btn_text="$t('report_excel')"
                      :disabled="!btnPrint"
                      @onclick="exportReport('EXCEL')"
                    />
                    <BaseButton
                      icon_type="print"
                      :btn_text="$t('report_pdf')"
                      :disabled="!btnPrint"
                      @onclick="exportReport('PDF')"
                    />-->
                  </div>
                    <!-- Confirm-->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          :disabled="!btnConfirm"
                          :color="currentTheme"
                          @click="onConfirmM"
                          v-on="on"
                        >
                          <v-icon>mdi-check-circle</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("confirm") }}</span>
                    </v-tooltip> -->
                    <!-- Cancel -->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          :disabled="!btnCancel"
                          :color="currentTheme"
                          @click="onCancel"
                          v-on="on"
                        >
                          <v-icon>mdi-cancel</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("cancel") }}</span>
                    </v-tooltip> -->
                    <!-- Replace -->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          :disabled="!btnReplace"
                          :color="currentTheme"
                          @click="onReplicate"
                          v-on="on"
                        >
                          <v-icon>mdi-content-duplicate</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("replicate") }}</span>
                    </v-tooltip> -->
                    <!-- Add -->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          color="success"
                          @click="addNewMaster"
                          :disabled="!btnAddMaster"
                        >
                          <v-icon v-on="on">mdi-plus-thick</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("add") }}</span>
                    </v-tooltip> -->
                    <!-- Save -->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          :color="currentTheme"
                          @click="saveMaster"
                          :disabled="!btnSaveMaster"
                        >
                          <v-icon v-on="on">mdi-content-save</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("save") }}</span>
                    </v-tooltip> -->
                    <!-- Delete -->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          color="error"
                          @click="openDeleteDialog"
                          :disabled="!btnDeleteMaster"
                        >
                          <v-icon v-on="on">mdi-delete</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("delete") }}</span>
                    </v-tooltip> -->
                    <!-- Report -->
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          :color="currentTheme"
                          :disabled="isProcessing"
                          v-show="false"
                          v-if="btnPrint"
                        >
                          <v-icon v-on="on">mdi-file-excel</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("report") }}</span>
                    </v-tooltip>  -->
                  </v-col>
                </v-row>
                <!-- Form -->
                <!-- row 1  -->
                <v-row dense align="center" justify="space-between">
                  <v-col lg="2" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('company')"
                      :items="companyList"
                      v-model="mstData.TCO_COMPANY_PK"
                      @change="onchangecompany"
                    ></v-select>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('biz_place')"
                      :items="bizPlaceList"
                      v-model="mstData.TCO_BUSPLACE_PK"
                      @change="onChangeBizPlace"
                    ></v-select>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('voucher_type')"
                      :items="voucherTypeList"
                      v-model="mstData.VOUCHER_TYPE"
                    ></v-select>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-1">
                    <v-checkbox
                      dense
                      hide-details
                      class="my-1"
                      :label="$t('auto')"
                      true-value="Y"
                      false-value="N"
                      v-model="mstData.AUTO_YN"
                      @change="onChangeAuto"
                    ></v-checkbox>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      validate-on-blur
                      :label="$t('voucher_no')"
                      v-model="mstData.VOUCHERNO"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('seq')"
                      v-model="mstData.SEQ"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="3" cols="12" class="py-1"> </v-col>
                </v-row>
                <!-- row 2  -->
                <v-row dense align="center" justify="space-between">
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      v-model="mstData.CONSIGNOR_PK"
                      v-show="false"
                    ></v-text-field>
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      readonly
                      :label="$t('ar_code')"
                      @dblclick="openPartnerDialog"
                      v-model="mstData.CONSIGNOR_CD"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="3" cols="12" class="py-2">
                    <v-text-field
                      dense
                      hide-details
                      readonly
                      :label="$t('ar_name')"
                      v-model="mstData.CONSIGNOR_NM"
                    >
                    </v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-1">
                    <datePicker
                      :label="$t('trans_date')"
                      @returnValue="
                        mstData.TR_DATE = $event;
                        mstData.INVOICE_DATE = $event;
                      "
                      :rules="validationRule.require"
                      :inputValue="mstData.TR_DATE"
                    >
                    </datePicker>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('slip_status')"
                      :items="slipStatusList"
                      v-model="mstData.TR_STATUS"
                    ></v-select>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-1"> </v-col>
                  <v-col lg="2" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('report_type')"
                      :items="reportTypeList"
                      v-model="lstReport_Type"
                    ></v-select>
                  </v-col>
                </v-row>
                <!-- row 3  -->
                <v-row dense align="center" justify="space-between">
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      v-model="mstData.TAC_ABACCTCODE_PK"
                      v-show="false"
                    ></v-text-field>
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      readonly
                      :label="$t('account_cd')"
                      @dblclick="openAccountDialog"
                      v-model="mstData.AC_CD"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      dense
                      hide-details
                      readonly
                      :label="$t('account_nm')"
                      v-model="mstData.AC_NM"
                    >
                    </v-text-field>
                  </v-col>
                  <v-col lg="3" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('desc_ar')"
                      v-model="mstData.REMARK"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="3" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('local_desc_ar')"
                      v-model="mstData.REMARK2"
                    ></v-text-field>
                  </v-col>

                  <v-col lg="1" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="CODE"
                      :label="$t('trans_ccy')"
                      :items="bookCcyList"
                      v-model="mstData.TR_CCY"
                      @change="onChangRate"
                    ></v-select>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('trans_ccy_name')"
                      v-model="mstData.TR_RATE"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <!-- row 4 -->
                <v-row dense align="center" justify="space-between">
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('net_amount')"
                      format="###,###,###.##"
                      v-model="mstData.TOT_NET_TR_AMT"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('book_amount')"
                      format="###,###,###,###"
                      v-model="mstData.TOT_NET_BK_AMT"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('vat_net')"
                      format="###,###,###.##"
                      v-model="mstData.TOT_VAT_TR_AMT"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('vat_book')"
                      format="###,###,###,###"
                      v-model="mstData.TOT_VAT_BK_AMT"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('total_net_amount')"
                      format="###,###,###.##"
                      v-model="mstData.TOTAL_TR"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('total_book_amount')"
                      format="###,###,###,###"
                      v-model="mstData.TOTAL_BK"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <!-- row 5  -->

                <v-row dense>
                  <v-col lg="12" cols="12" class="py-1">
                    <v-btn
                      text
                      icon
                      color="red lighten-2"
                      @click="onShowFullDetails"
                    >
                      <v-icon color="orange darken-2">{{ this.myIcon }}</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>

                <v-row justify="start" v-if="showGridMaster">
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      v-model="mstData.TRANS_TYPE_PK"
                      v-show="false"
                    ></v-text-field>
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('trans_type_cd')"
                      @dblclick="openTransactionTypeDialog"
                      v-model="mstData.TRANS_TYPE_CD"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="3" cols="12" class="py-2">
                    <v-text-field
                      dense
                      hide-details
                      readonly
                      :label="$t('trans_type_nm')"
                      v-model="mstData.TRANS_TYPE_NM"
                    >
                    </v-text-field>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="CODE"
                      :label="$t('order_ccy')"
                      :items="bookCcyList"
                      v-model="mstData.ORDER_CCY"
                    ></v-select>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('order_ccy')"
                      v-model="mstData.ORDER_TRRATE"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-1">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('vat_tax')"
                      :items="vatTaxList"
                      v-model="mstData.VAT_RATE"
                    ></v-select>
                  </v-col>
                  <v-col lg="2" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('order_amt')"
                      v-model="mstData.ORDER_TRAMT"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-2">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      item-value="CODE"
                      item-text="CODE"
                      :label="$t('book_ccy')"
                      :disabled="isProcessing"
                      :items="bookCcyList"
                      v-model="mstData.BK_CCY"
                    ></v-select>
                  </v-col>
                  <v-col lg="1" cols="12" class="py-2">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('book_ccy_name')"
                      v-model="mstData.BK_RATE"
                      :disabled="isProcessing"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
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
            <v-tabs-items
              v-model="tabAR"
              class="mb-2"
              height="35"
              next-icon="mdi-arrow-right-bold-box-outline"
              prev-icon="mdi-arrow-left-bold-box-outline"
              :color="currentTheme"
              :show-arrows="$vuetify.breakpoint.xsOnly"
            >
              <v-tab-item v-for="item in itemsTab" :key="item.tab">
                <component
                  :refe="tabAR"
                  :paras="paras"
                  v-bind:is="item.content"
                  @retunData="returnData($event)"
                ></component>
              </v-tab-item>
            </v-tabs-items>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <v-text-field
      v-show="false"
      :label="$t('enclose')"
      v-model="txtEnclose"
    ></v-text-field>
    <v-text-field
      v-show="false"
      :label="$t('recv_person')"
      v-model="mstData.RECV_PERSON"
    ></v-text-field>
    <v-text-field
      v-show="false"
      :label="$t('declaration_no')"
      v-model="mstData.DECLARE_NO"
    ></v-text-field>
    <v-text-field v-show="false" v-model="txtContract_PK"></v-text-field>
    <v-text-field
      v-show="false"
      readonly
      :label="$t('contract')"
      @dblclick="openPartnerDialog"
      v-model="mstData.CONTRACT_NO"
    ></v-text-field>
    <v-text-field v-show="false" v-model="mstData.COLLECTION_PK"></v-text-field>
    <v-text-field
      v-show="false"
      :label="$t('ar_collection_cd')"
      @dblclick="openPartnerDialog"
      v-model="mstData.COLLECTION_CD"
    ></v-text-field>
    <v-text-field
      v-show="false"
      dense
      hide-details
      readonly
      :label="$t('ar_collection_nm')"
      v-model="mstData.COLLECTION_NM"
    >
    </v-text-field>
    <v-text-field v-show="false" v-model="mstData.IMPORTER_PK"></v-text-field>
    <v-text-field
      v-show="false"
      readonly
      :label="$t('importer_cd')"
      v-model="mstData.IMPORTER_CD"
    ></v-text-field>
    <v-text-field
      v-show="false"
      dense
      hide-details
      readonly
      :label="$t('importer_nm')"
      v-model="mstData.IMPORTER_NM"
    ></v-text-field>
    <v-text-field
      v-show="false"
      :label="$t('buyer')"
      v-model="mstData.BUYER_NAME"
    ></v-text-field>
    <v-select
      v-show="false"
      item-value="SERIAL_NO_CODE"
      item-text="SERIAL_NO_NAME"
      :items="serialNoList"
      v-model="mstData.SERIAL_NO"
    ></v-select>
    <v-text-field v-show="false" v-model="mstData.BUYER_ADDR1"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.INVOICE_NO"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.ADDR1"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.ADDR2"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.ADDR3"></v-text-field>
    <v-text-field
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      v-model="mstData.TAX_CODE"
    ></v-text-field>
    <v-text-field
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      v-model="mstData.BANK_ACCOUNT"
    ></v-text-field>
    <v-select
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      :items="eiStatusList"
      v-model="mstData.EI_STATUS"
    ></v-select>
    <v-select
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      :items="invoiceDescList"
      v-model="mstData.INVOICE_DESC"
    ></v-select>
    <v-text-field v-show="false" v-model="mstData.INVOICE_DESC2"></v-text-field>
    <v-select
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      :items="invoiceTypeList"
      v-model="mstData.INVOICE_TYPE"
    ></v-select>
    <datePicker
      v-if="false"
      @returnValue="mstData.DECLARE_DT = $event"
    ></datePicker>
    <v-text-field
      v-show="false"
      v-model="mstData.CUSTOMER_OFF_PK"
    ></v-text-field>
    <v-text-field
      v-show="false"
      @dblclick="openPartnerDialog"
      v-model="mstData.CUSTOMER_OFF_CD"
    ></v-text-field>
    <v-text-field v-show="false" v-model="mstData.CUSTOMER_OFF_NM">
    </v-text-field>
    <datePicker
      v-if="false"
      @returnValue="mstData.DUE_DATE = $event"
    ></datePicker>
    <v-text-field v-show="false" v-model="txtContract_PK"></v-text-field>
    <v-checkbox
      v-show="false"
      true-value="Y"
      false-value="N"
      v-model="mstData.SAMPLE_YN"
    ></v-checkbox>
    <v-select
      v-show="false"
      item-value="CODE"
      item-text="NAME"
      :items="bookCcyList"
      v-model="mstData.VAT_CCY"
    ></v-select>
    <v-text-field v-show="false" v-model="mstData.VAT_RATE"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.EI_REMARK"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.TCO_DEPT_PK"></v-text-field>
    <v-select
      v-show="false"
      item-value="CODE"
      item-text="CODE"
      :items="originList"
      v-model="mstData.TR_TYPE_S"
    ></v-select>
    <datePicker
      v-if="false"
      @returnValue="mstData.INVOICE_DATE = $event"
      :rules="validationRule.require"
      :inputValue="mstData.INVOICE_DATE"
    ></datePicker>
    <v-select
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      :items="typeInvoiceList"
      v-model="mstData.INVOICE_FORM_SYMBOL"
    ></v-select>
    <v-select
      v-show="false"
      item-value="PK"
      item-text="TEXT"
      :items="bizPlaceList"
      v-model="mstData.TCO_BUSPLACE_PK"
    ></v-select>
    <v-select
      v-show="false"
      item-value="FORM_NO_CODE"
      item-text="FORM_NO_NAME"
      :items="fromNoList"
      v-model="mstData.FORM_NO"
    ></v-select>
    <v-text-field v-show="false" v-model="txtCause_Cancel"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.TAC_ABPL_PK"></v-text-field>
    <v-text-field v-show="false" v-model="mstData.TCO_BSUSER_PK"></v-text-field>
    <v-text-field
      v-show="false"
      v-model="mstData.TEI_CUSTOMER_PK"
    ></v-text-field>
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
    <cause-cancel-dialog
      ref="causeCancelDialog"
      @onConfirm="cancelPro"
    ></cause-cancel-dialog>
    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="mappingAccount"
    ></account-dialog>
    <partner-dialog
      ref="partnerDialog"
      @callBackData="mappingPartner"
      :AcntType="true" 
    ></partner-dialog>
    <partners-dialog
      ref="partnersDialog"
      @callBackData="mappingPartners"
      :AcntType="true" 
    ></partners-dialog>
    <delete-dialog
      ref="deleteDialog"
      :deleteProps="deleteProps"
      @returnDeletedItem="removeDeletedItem"
    ></delete-dialog>
    <transaction-type-dialog
      ref="transTypeDialog"
      @returnTransactionTypeInfo="mappingTransType"
    ></transaction-type-dialog>
    <v-text-field v-show="false" v-model="mstData.PK"></v-text-field>
  </v-container>
</template>

<script>
import moment from "moment";
const findValueDeep = require("deepdash/findValueDeep");
export default {
  layout: "default",
  middleware: "user",
  components: {
    transactionTypeDialog: () =>
      import("@/components/dialog/TransactionTypeDialog"),
    causeCancelDialog: () => import("@/components/dialog/CauseCancelDialog"),
    accountDialog: () => import("@/components/dialog/AccountEiDialog"),
    partnersDialog: () => import("@/components/dialog/PartnerEiDialog"),
    partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
    DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    tabItemInfo: () => import("@/components/part/60/60/6060018_itemInfo"),
    tabCosting: () => import("@/components/part/60/60/6060018_costing"),
    tabPL: () => import("@/components/part/60/60/6060018_pl"),
  },

  data: () => ({
    itemsTab: [
      { tab: "Item Info", content: "tabItemInfo" },
      // { tab: 'Costing', content: 'tabCosting' },
      { tab: "PL", content: "tabPL" },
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
    btnSaveMaster: true,
    btnDeleteMaster: true,
    btnConfirm: true,
    btnCancel: true,
    btnReplace: true,
    btnAddMaster: true,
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
    txtCustomer_Pk: "",
    txtExchange_Rate: "",
    selectedTab: undefined,
    companyList: [],
    invoiceTypeList: [],
    invoiceDescList: [],
    eiStatusList: [],
    bizPlaceList: [],
    slipStatusListS: [],
    lstSlip_StatusS: "",
    originList: [],
    slipStatusList: [],
    vatTaxList: [],
    vatCcyList: [],
    voucherTypeList: [],
    txtVoucher_NoS: "",
    txtInv_NoS: "",
    txtSeqS: "",
    txtCustomer_CDS: "",
    txtCustomer_NMS: "",
    bookCcyList: [],
    lstReport_Type: "",
    reportTypeList: [],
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
    fromDateMenu: false,
    fromDate: "",
    toDateMenu: false,
    toDate: "",
    confirmDateMenu: false,
    confirmDate: "",
    description: "",
    companyGroupList: [],
    companyGroup: "",
    mstData: null,
    mstPara: [],
    selectedItemKeysMaster: [],
    formIsValid: undefined,
    searchData: {
      value: "",
      type: "",
    },
    actionType: "",
    deleteProps: {},
    fromNoList: [],
    txtContract_PK: "",
    txtSlip_Status: "",
    gridSearch: [],
    paras_vat: "",
    paras_remark: "",
    paras_remark2: "",
    paras: "",
    bizPlaceListS: [],
    lstBizPlace: "",
    selectList: [],
    txtCRCA_PK: "",
    slipTypeList: [],
    lstSlipType: "",
    month:"",
    serialno_formno_list:[]
  }),

  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.initMasterData();
    this.getListCodes();
    this.initPara();
    this.buttonStatus();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    limitHeight_S() {
      return this.windowHeight - 120;
    },
    limitHeight() {
      if (this.$vuetify.breakpoint.lgAndUp) {
        return;
      } else if (
        this.$vuetify.breakpoint.mdAndDown &&
        !this.$vuetify.breakpoint.xsOnly
      ) {
        return;
      } else {
        return;
      }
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
        this.search();
      }
    },
    month(val) {
      if (val) {
        this.fromDate = val + "01";
        this.toDate = val + this._maxDateOfMonth(val);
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

      const dso_vatrate_list = {
        type: "list",
        selpro: "AC_GET_VAT_EI",
        para: [this.mstData.TCO_COMPANY_PK, "ACCR0110"],
      };
      this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
      //this.mstData.VAT_RATE = this.vatTaxList[0].CODE;

      const dso_trans_slip = {
        type: "list",
        selpro: "LG_F_TRAN_SLIP_LST",
        para: ["LGIN0204", "O100"],
      };
      this.slipTypeList = await this._dsoCall(dso_trans_slip, "select", false);
      //this.lstSlipType = this.slipTypeList[0].CODE;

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
      const results = await this._getCommonCode2(
        parentCodes,
        this.user.TCO_COMPANY_PK
      );
      if (results.length) {
        this.slipStatusList = results[0]; //ACBG0010
        this.mstData.TR_STATUS = "1"; //this.slipStatusList[1].CODE

        this.slipStatusListS = results[0];
        this.slipStatusListS.unshift({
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
        //this.mstData.VOUCHER_TYPE = "AR"; //this.voucherTypeList[0].CODE

        this.invoiceTypeList = results[5]; //ACEI0020
        this.mstData.INVOICE_TYPE = this.invoiceTypeList[0].CODE;

        this.eiStatusList = results[6]; //ACEI0010
        this.mstData.EI_STATUS = this.eiStatusList[0].CODE;

        this.invoiceDescList = results[7]; //EACAB080
        this.mstData.INVOICE_DESC = this.invoiceDescList[0].CODE;

        this.typeInvoiceList = results[8]; //ACBG0181
        this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
      }
      this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
      this.selectedCompany,
        "ACBG0130",
        "AR"
      ]);

      //this.voucherTypeList = results[4]; //ACBG0130
      this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
      this.mstData.TCO_DEPT_PK = this.user.TCO_ORG_PK;

      this.getCommonInit();

      this.getGetRate();
    },
    async onchangecompany() {
      this.bizPlaceListS = [];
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

      /*const dso_serialno_formno_list = {
        type: "list",
        selpro: "AC_FORM_NO_SERIAL_NO_MAPPING",
        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK],
      };
      this.serialno_formno_list = await this._dsoCall(dso_serialno_formno_list, "select", false);

      if (this.serialno_formno_list.length > 0) {
           this.mstData.FORM_NO = this.serialno_formno_list[0].FORM_NO_CODE;
           this.mstData.SERIAL_NO = this.serialno_formno_list[0].SERIAL_NO_CODE;
      }*/

      const dso_vatrate_list = {
        type: "list",
        selpro: "AC_GET_VAT_EI",
        para: [this.selectedCompany, "ACCR0110"],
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
        //this.mstData.VOUCHER_TYPE = "AR"; //this.voucherTypeList[0].CODE

        this.invoiceTypeList = results[5]; //ACEI0020
        this.mstData.INVOICE_TYPE = this.invoiceTypeList[0].CODE;

        this.eiStatusList = results[6]; //ACEI0010
        this.mstData.EI_STATUS = this.eiStatusList[0].CODE;

        this.invoiceDescList = results[7]; //EACAB080
        this.mstData.INVOICE_DESC = this.invoiceDescList[0].CODE;

        this.typeInvoiceList = results[8]; //ACBG0181
        this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE; //  typeInvoiceList:[], lstTypeInvoice:'',
      }
      this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
      this.selectedCompany,
        "ACBG0130",
        "AR"
      ]);

      //this.voucherTypeList = results[4]; //ACBG0130
      this.mstData.VOUCHER_TYPE = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
      this.getCommonInit();

      this.getGetRate();
    },
    formatDate(date) {
      if (!date) {
        const time = new Date();
        return moment(time).format(this.curLang.DATE_FORMAT.toUpperCase());
        //console.log(time)
      }
      return moment(date).format(this.curLang.DATE_FORMAT.toUpperCase());
    },

    onSelectionMaster(data) {
      if (data.selectedRowKeys.length > 0) {
        this.selectedItemKeysMaster = data.selectedRowKeys;
        if (
          this.selectedItemKeysMaster !== null ||
          this.selectedItemKeysMaster !== ""
        ) {
          this.searchMaster(this.selectedItemKeysMaster);
        }
      }
    },
    onSelectionChanged({ selectedRowKeys }) {
      this.selectList = selectedRowKeys;
      console.log(this.selectList);
    },
    async OnMakeAR() {
      if (confirm("do_you_want_to_make_ar")) {
        this.txtCRCA_PK = "";
        if (this.selectList.length > 0) {
          for (let i = 0; i < this.selectList.length; i++) {
            this.txtCRCA_PK += this.selectList[i] + ",";
          }

          const dso = {
            type: "process",
            updpro: "AC_PRO_6060018_MAKE_AR",
            para: [
              this.txtCRCA_PK,
              this.mstData.TCO_COMPANY_PK,
              this.mstData.TCO_BUSPLACE_PK,
            ],
          };
          const result = await this._dsoCall(dso, "process", false);
          if (result.length > 0) {
            this.showNotification(
              "success",
              this.$t("confirm_sucessfull"),
              "",
              5000
            );
          }
        } else {
          this.showNotification(
            "waring",
            this.$t("alert"),
            this.$t("please_choose_a_node_first")
          );
        }
      }
    },
    async OnCancelAR() {
      if (confirm("Do you want to Cancel Make AR?")) {
        this.txtCRCA_PK = "";
        if (this.selectList.length > 0) {
          for (let i = 0; i < this.selectList.length; i++) {
            this.txtCRCA_PK += this.selectList[i] + ",";
          }

          const dso = {
            type: "process",
            updpro: "AC_PRO_6060018_CANCEL_AR",
            para: [
              this.txtCRCA_PK,
              this.mstData.TCO_COMPANY_PK,
              this.mstData.TCO_BUSPLACE_PK,
            ],
          };
          const result = await this._dsoCall(dso, "process", false);
          if (result.length > 0) {
            this.showNotification(
              "success",
              this.$t("confirm_sucessfull"),
              "",
              5000
            );
          }
        } else {
          this.showNotification(
            "waring",
            this.$t("alert"),
            this.$t("please_choose_a_node_first")
          );
        }
      }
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
        proc: "AC_UPD_6060018_TAC_CRCA_OTHER",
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
        ],
        arrayName: "treeList",
      };
      this.clearInput();
      this.buttonStatus();
    },
    PasteRow(evt) {
      let paras = {
        TCO_COMPANY_PK: this.selectedCompany,
        STD_YM: this.month.replace("-", ""),
      };
      this.$refs[this.selectedTab].PasteRow(paras, evt);
    },
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    openPartnerDialogS() {
      this.$refs.partnersDialog.dialogIsShow = true;
    },
    openPartnerDialog() {
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      this.mstData.TAC_ABACCTCODE_PK = item.PK;
      this.mstData.AC_CD = item.AC_CD;
      this.mstData.AC_NM = item.AC_NM;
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
        this.mstData.TRANS_TYPE_PK = item.trans.PK;
        this.mstData.TRANS_TYPE_CD = item.trans.TR_TYPE;
        this.mstData.TRANS_TYPE_NM = item.trans.TR_TPNM;
      }
    },
    mappingPartner(value) {
      this.mstData.CONSIGNOR_PK = value.PK;
      this.mstData.CONSIGNOR_CD = value.PARTNER_ID;
      this.mstData.CONSIGNOR_NM = value.PARTNER_NAME;
      this.mstData.IMPORTER_PK = value.PK;
      this.mstData.IMPORTER_CD = value.PARTNER_ID;
      this.mstData.IMPORTER_NM = value.PARTNER_NAME;
      this.mstData.COLLECTION_PK = value.PK;
      this.mstData.COLLECTION_CD = value.PARTNER_ID;
      this.mstData.COLLECTION_NM = value.PARTNER_NAME;
      this.mstData.CUSTOMER_OFF_PK = value.PK;
      this.mstData.CUSTOMER_OFF_CD = value.PARTNER_ID;
      this.mstData.CUSTOMER_OFF_NM = value.PARTNER_NAME;
      this.mstData.TAX_CODE = value.TAX_CODE;
      this.mstData.ADDR1 = value.ADDR1;
      this.mstData.ADDR2 = value.ADDR2;
      this.mstData.ADDR3 = value.ADDR3;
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
          },
          { childrenPath: "children" }
        );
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
      p_EiStatus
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
      ];
      return paras;
    },
    search() {
      this.searchDataGrid();
    },
    addNewMaster() {
      this.actionType = "i";
      this.clearInput();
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
        ""
      );
    },

    buttonStatus() {
      if (this.mstData.TR_STATUS === "1") {
        this.btnAddMaster = true;
        this.btnSaveMaster = true;
        this.btnDeleteMaster = true;
        if (this.mstData.INVOICE_FORM_SYMBOL === "E") {
          this.btnConfirm = false;
        } else {
          this.btnConfirm = true;
        }
        this.btnCancel = false;
        this.btnReplace = false;
        this.btnPrint = false;
      } else if (this.mstData.TR_STATUS === "2") {
        this.btnAddMaster = true;
        this.btnSaveMaster = false;
        this.btnDeleteMaster = false;
        this.btnConfirm = false;
        this.btnCancel = true;
        this.btnReplace = false;
        this.btnPrint = true;
      } else if (this.mstData.TR_STATUS === "0") {
        this.btnAddMaster = true;
        this.btnSaveMaster = false;
        this.btnDeleteMaster = false;
        this.btnConfirm = false;
        this.btnCancel = false;
        this.btnReplace = false;
        this.btnPrint = true;
      } else if (this.mstData.TR_STATUS === "3") {
        this.btnAddMaster = true;
        this.btnSaveMaster = false;
        this.btnDeleteMaster = false;
        this.btnConfirm = false;
        this.btnCancel = false;
        this.btnReplace = true;
        this.btnPrint = true;
      } else if (this.mstData.TR_STATUS === "9") {
        this.btnAddMaster = true;
        this.btnSaveMaster = false;
        this.btnDeleteMaster = false;
        if (this.mstData.EI_STATUS === "1") {
          this.btnConfirm = true;
        } else {
          this.btnConfirm = false;
        }
        this.btnCancel = false;
        this.btnReplace = false;
        this.btnPrint = true;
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
      //this.mstData.TCO_BUSPLACE_PK 				=	value.TCO_COMPANY_PK
      //this.mstData.VOUCHERNO 						  =	value.VOUCHER_TYPE
      this.mstData.SEQ = "";
      //this.mstData.FORM_NO 								=	value.FORM_NO
      this.mstData.VOUCHERNO = "";
      this.mstData.BUYER_NAME = "";
      //this.mstData.SERIAL_NO 							=	value.SERIAL_NO
      this.mstData.TR_STATUS = "1";
      this.mstData.BUYER_ADDR1 = "";
      this.mstData.INVOICE_NO = "";
      //this.mstData.TRANS_TYPE_PK					=	value.TAC_ABTRTYPE_PK
      //this.mstData.TRANS_TYPE_CD 					= value.TR_TYPE
      //this.mstData.TRANS_TYPE_NM 				  = value.TR_TPNM
      this.mstData.ADDR1 = "";
      this.mstData.ADDR2 = "";
      this.mstData.ADDR3 = "";
      this.mstData.VAT_RATE = "10";
      //this.mstData.TAC_ABACCTCODE_PK 			=	value.TAC_ABACCTCODE_PK
      //this.mstData.AC_CD  						    = value.AC_CD
      //this.mstData.AC_NM 							    = value.AC_NM
      this.mstData.TAX_CODE = "";
      this.mstData.BANK_ACCOUNT = "";
      this.mstData.EI_STATUS = "0";
      this.mstData.REMARK = "";
      //this.mstData.TR_CCY 							    =	"VND"
      this.mstData.TR_RATE = "1";
      this.mstData.INVOICE_DESC = "";
      this.mstData.REMARK2 = "";
      this.mstData.TOT_NET_TR_AMT = "0";
      this.mstData.TOT_NET_BK_AMT = "0";
      this.mstData.TOT_VAT_TR_AMT = "0";
      this.mstData.TOT_VAT_BK_AMT = "0";
      this.mstData.TOTAL_TR = "0";
      this.mstData.TOTAL_BK = "0";
      //this.mstData.ORDER_CCY 							  =	"VND"
      this.mstData.ORDER_TRRATE = "1";
      this.mstData.INVOICE_TYPE = "0";
      this.mstData.DECLARE_DT = moment(String(time)).format("YYYYMMDD");
      this.mstData.DECLARE_NO = "";
      this.mstData.CUSTOMER_OFF_PK = "";
      this.mstData.CUSTOMER_OFF_CD = "";
      this.mstData.CUSTOMER_OFF_NM = "";
      this.mstData.DUE_DATE = moment(String(time)).format("YYYYMMDD");
      this.mstData.CONTRACT_NO = "";
      this.mstData.AUTO_YN = "Y";
      this.mstData.RECV_PERSON = "";
      //this.txtEnclose 								    =	value.ENCLOSE,
      //this.mstData.BK_CCY 								  =	"VND"
      this.mstData.BK_RATE = "1";
      //this.mstData.VAT_CCY 								  =	"VND"
      this.mstData.VAT_RATE = "0";
      this.mstData.TEI_CUSTOMER_PK = "";
      this.mstData.EI_REMARK = "";
      this.mstData.TCO_BSUSER_PK = "";
      this.mstData.TAC_ABPL_PK = "";
      this.mstData.TCO_DEPT_PK = "";
      this.txtExchange_Rate = "1";
    },
    markDeleteItems() {
      this.$refs[this.selectedTab].markDeleteItems();
    },
    async getCommonInit() {
      this.isProcessing = true;
      this.$axios
        .$post("dso/callproc", {
          proc: "AC_SEL_6060018_ACNT_CODE_OTHER",
          para: [this.mstData.TCO_COMPANY_PK, "6060018"],
        })
        .then((res) => {
          if (res.data) {
            const value = res.data[0];
            this.mstData.TRANS_TYPE_PK = value.TRANS_TYPE_PK;
            this.mstData.TRANS_TYPE_CD = value.TRANS_TYPE_CD;
            this.mstData.TRANS_TYPE_NM = value.TRANS_TYPE_NM;
            this.mstData.TAC_ABACCTCODE_PK = value.ACCOUNT_PK;
            this.mstData.AC_CD = value.ACCOUNT_CD;
            this.mstData.AC_NM = value.ACCOUNT_NM;
            this.txtTRANS_CR_CD = value.TRANS_CR_CD;
            this.txtTRANS_CR_PK = value.TRANS_CR_PK;
            this.txtTRANS_CR_NM = value.TRANS_CR_NM;
            this.txtTRANS_DR_CD = value.TRANS_DR_CD;
            this.txtTRANS_DR_PK = value.TRANS_DR_PK;
            this.txtTRANS_DR_NM = value.TRANS_DR_NM;
            this.txtTRANS_VAT_CD = value.TRANS_VAT_CD;
            this.txtTRANS_VAT_PK = value.TRANS_VAT_PK;
            this.txtTRANS_VAT_NM = value.TRANS_VAT_NM;
            this.txtVAT_CALC = value.VAT_CALC;
            this.txtTRANSTP_COST_CD = value.TRANSTP_COST_CD;
            this.txtTRANSTP_AR_NM_COST = value.TRANSTP_AR_NM_COST;
            this.txtTRANSTP_AR_PK_COST = value.TRANSTP_AR_PK_COST;
            this.txtSAMPLE_ACC_PK = value.SAMPLE_ACC_PK;
            this.txtSAMPLE_ACC_CD = value.SAMPLE_ACC_CD;
            this.txtSAMPLE_ACC_NM = value.SAMPLE_ACC_NM;
          } else {
            this.actionType = "i";
            this.clearInput();
          }
        })
        .catch((e) => {
          this.showNotification(
            "danger",
            this.$t("error_occurs"),
            e.message
          );
        })
        .then(() => {
          this.isProcessing = false;
        });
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
    onChangRate() {
      this.getGetRate();
    },
    onChangeAuto() {
      if (this.mstData.AUTO_YN === "Y") {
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
      this.isProcessing = true;
      this.$axios
        .$post("dso/callproc", {
          proc: "AC_GET_RATE_EI",
          para: [
            this.mstData.TCO_COMPANY_PK,
            this.mstData.TR_CCY,
            this.mstData.TR_DATE,
          ],
        })
        .then((res) => {
          if (res.data) {
            const value = res.data[0];
            this.mstData.TR_RATE = value.TR_RATE;
            this.mstData.BK_RATE = value.BK_RATE;
          } else {
            this.actionType = "i";
            this.clearInput();
          }
        })
        .catch((e) => {
          this.showNotification(
            "danger",
            this.$t("error_occurs"),
            e.message
          );
        })
        .then(() => {
          this.isProcessing = false;
        });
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
      } else {
        this.companyList = [];
      }
    },
    async searchMaster(init) {
      const dso = {
        type: "control",
        selpro: "AC_SEL_6060018_CRCA_OTHER_NC",
        para: [init],
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.mstData = {
          ...row,
        };
        this.calculateAmount(init);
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
          this.mstData.EI_STATUS
        );
      } else {
        this.actionType = "";
        this.clearInput();
      }
    },

    onConfirmM() {
      this.confirm();
    },
    async confirm() {
      const dso = {
        type: "process",
        updpro: "AC_PRO_6060018_CRCA_CONF",
        para: [this.mstData.PK, "1"],
      };
      const result = await this._dsoCall(dso, "process", true);
      this.mstData.PK = result[0].PK;
      this.searchMaster(this.mstData.PK);
    },
    onCancel() {
      this.$refs.causeCancelDialog.dialogIsShow = true;
      //this.cancel();
    },
    cancelPro(item) {
      this.txtCause_Cancel = item;
      this.cancel();
    },
    async cancel() {
      this.getSearchParas();
      const dso = {
        type: "process",
        updpro: "AC_PRO_6060018_CONFCANCEL",
        para: [this.mstData.PK, 1, this.txtCause_Cancel],
      };
      const result = await this._dsoCall(dso, "process", true);
      this.mstData.PK = result[0].PK;
      this.searchMaster(this.mstData.PK);
    },

    async saveMaster() {
      if (this.validateData("Master")) {
        if (this.active === "N") {
          // khong tu dong
          if (Trim(this.mstData.VOUCHERNO) == "") {
            alert(
              "Voucher No is not null" +
                "\n" +
                "Mã số chứng từ thì không được rỗng!!!"
            );
            return false;
          }
        }

        if (
          this.mstData._rowstatus !== "i" &&
          this.mstData._rowstatus !== "d"
        ) {
          this.mstData._rowstatus = "u";
        }
        const dso = {
          type: "control",
          selpro: "AC_SEL_6060018_CRCA_OTHER_NC",
          updpro: "AC_UPD_6060018_TAC_CRCA_OTHER",
          para: [this.mstData.PK],
          elname: this.mstPara,
          data: this.mstData,
        };
        let row = await this._dsoCall(dso, "update", true);
        if (row) {
          this.mstData = { ...row };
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
            this.mstData.EI_STATUS
          );
        } else {
          this.isProcessing = false;
          this.showNotification(
            "danger",
            this.$t("modify_failed"),
            "ALERT",
            5000
          );
          this.searchMaster(this.mstData.PK);
          //this.search();
        }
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
        this.lstBizPlace,
      ];
      //alert(this.fromDate);
      const dso = {
        type: "grid",
        selpro: "AC_SEL_TAC_CRCA_OTHER_LST_NC",
        para: pa, //type array[]
      };
      this.dxg_gridSearch = await this._dsoCall(dso, "select", false);
    },
    returnData(data) {
      //console.log('return:  '+ data);
      this.searchMaster(data);
    },
    onAmountBook() {
      this.mstData.TOT_NET_TR_AMT = this._formatNumber(
        this.mstData.TOT_NET_TR_AMT,
        2
      );
      this.mstData.TOT_NET_BK_AMT = this._formatNumber(
        this.mstData.TOT_NET_BK_AMT,
        0
      );
      this.mstData.TOT_VAT_TR_AMT = this._formatNumber(
        this.mstData.TOT_VAT_TR_AMT,
        2
      );
      this.mstData.TOT_VAT_BK_AMT = this._formatNumber(
        this.mstData.TOT_VAT_BK_AMT,
        0
      );
      this.mstData.TOTAL_TR = this._formatNumber(this.mstData.TOTAL_TR, 2);
      this.mstData.TOTAL_BK = this._formatNumber(this.mstData.TOTAL_BK, 0);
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
      ];
    },
    initMasterData() {
      this.mstData = {
        _rowstatus: "i",
        PK: "",
        //TCO_COMPANY_PK: "",
        TR_DATE: new Date().toISOString().substr(0, 10),
        //TR_TYPE_S: "",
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
        //TRANS_TYPE_PK: "",
        TR_TYPE: "",
        TR_TPNM: "",
        ADDR1: "",
        ADDR2: "",
        ADDR3: "",
        VAT_RATE: "",
        //TAC_ABACCTCODE_PK: "",
        //AC_CD: "",
        //AC_NM: "",
        TAX_CODE: "",
        BANK_ACCOUNT: "",
        //EI_STATUS: "",
        REMARK: "",
        TR_CCY: "",
        TR_RATE: "",
        //INVOICE_DESC: "",
        //INVOICE_DESC_2: "",
        TOT_NET_TR_AMT: "",
        TOT_NET_BK_AMT: "",
        TOT_VAT_TR_AMT: "",
        TOT_VAT_BK_AMT: "",
        TOTAL_TR: "",
        TOTAL_BK: "",
        //ORDER_CCY: "",
        //ORDER_TRRATE: "",
        INVOICE_TYPE: "",
        DECLARE_DT: new Date().toISOString().substr(0, 10),
        DECLARE_NO: "",
        CUSTOMER_PK: "",
        CUSTOMER_OFF_CD: "",
        CUSTOMER_OFF_NM: "",
        //DUE_DATE: "",
        CONTRACT_NO: "",
        AUTO_YN: "Y",
        SAMPLE_YN: "N",
        RECV_PERSON: "",
        ENCLOSE: "",
        //BK_CCY: "",
        BK_RATE: "",
        //VAT_CCY: "",
        TEI_CUSTOMER_PK: "",
        TCO_BUSPLACE_PK: "",
        TCO_BSUSER_PK: "",
        TAC_ABPL_PK: "",
        TCO_DEPT_PK: "",
        REMARK2: "",
        INVOICE_FORM_SYMBOL: "M",
      };
    },
    async calculateAmount(p_Crca_Pk) {
      await this.$axios
        .$post("dso/callproc", {
          proc: "AC_SEL_6060018_AMOUNT_M",
          para: [p_Crca_Pk],
        })
        .then((res) => {
          if (res.data) {
            const value = res.data[0];
            this.mstData.TOT_NET_TR_AMT = this._formatNumber(
              value.TOT_NET_TR_AMT,
              2
            );
            this.mstData.TOT_NET_BK_AMT = this._formatNumber(
              value.TOT_NET_BK_AMT,
              0
            );
            this.mstData.TOT_VAT_TR_AMT = this._formatNumber(
              value.TOT_VAT_TR_AMT,
              2
            );
            this.mstData.TOT_VAT_BK_AMT = this._formatNumber(
              value.TOT_VAT_BK_AMT,
              0
            );
            this.mstData.TOTAL_TR = this._formatNumber(value.TOTAL_TR, 2);
            this.mstData.TOTAL_BK = this._formatNumber(value.TOTAL_BK, 0);
          }
        });
      /*.catch((e) => {
                              this.showNotification('danger', this.$t('error_occurs'), e.message);
                        })*/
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
          return true;
          break;
      }
    },
    onReplicate() {
      //console.log('Replace111')
      this.replace();
    },
    async replace() {
      this.getSearchParas();
      const dso = {
        type: "process",
        updpro: "AC_PRO_6060018_REPLCATE_1",
        para: [this.mstData.PK, "1"],
      };
      const result = await this._dsoCall(dso, "process", true);
      this.mstData.PK = result[0].PK;
      this.searchMaster(this.mstData.PK);
      this.buttonStatus();
    },
    print() {},
    async onChangeBizPlace() {
      const dso_from_no = {
        type: "list",
        selpro: "AC_FORM_NO_EI_V2",
        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK],
      };
      this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
      this.mstData.FORM_NO = this.fromNoList[0].CODE;

      const dso_serial_no = {
        type: "list",
        selpro: "AC_SERIAL_NO_EI_V2",
        para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK],
      };
      this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
      if (this.serialNoList.length > 0) {
        this.mstData.SERIAL_NO = this.serialNoList[0].CODE;
      }
    },
    formatNetBKAmt(data) {
      return this._formatNumber(data.TOT_NET_BK_AMT, 2);
    },
    formatNetTRAmt(data) {
      return this._formatNumber(data.TOT_NET_TR_AMT, 2);
    },
    formatTaxAmt(data) {
      return this._formatNumber(data.TOT_VAT_TR_AMT, 2);
    },
    formatTRDate(data) {
      return this._formatNumber(data.TOT_VAT_TR_AMT, 2);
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
