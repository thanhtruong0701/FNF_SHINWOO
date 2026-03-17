<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row>
      <!--left panel-->
      <v-col class="px-0" v-show="showLeft" :cols="leftCols">
        <v-card>
          <v-container fluid class="pb-0">
            <v-row dense>
              <v-col cols="8" class="py-1">
                <v-select
                  dense
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company')"
                  :items="companyList"
                  v-model="selectedCompany"
                ></v-select>
              </v-col>
              <v-col cols="4" class="py-1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('invoice_no')"
                  v-model="txtSearchInvoiceNo"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="4" class="py-1">
                <datePicker
                  :label="$t('from')"
                  :defaultType="'startOfMonth'"
                  @returnValue="from_date = $event"
                ></datePicker>
              </v-col>
              <v-col cols="4">
                <datePicker :label="$t('to')" @returnValue="to_date = $event"></datePicker>
              </v-col>
              <v-col cols="4" class="py-1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('seq')"
                  v-model="txtSearchSeq"
                  @keypress.enter="leftSearch"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="8" class="py-1">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('voucher_type')"
                  :items="searchVoucherList"
                  v-model="selectedSearchVoucher"
                ></v-select>
              </v-col>
              <v-col cols="4" class="py-1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('voucher_no')"
                  v-model="txtSearchVoucherNo"
                  @keypress.enter="leftSearch"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="5" class="py-1">
                <v-select
                  clearable
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('status')"
                  :items="statusList"
                  v-model="selectedStatus"
                ></v-select>
              </v-col>
              <v-col cols="6" class="py-1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('supplier')"
                  @dblclick="openPartnerDialog('search_supplier')"
                  v-model="txtSearchSuplier"
                ></v-text-field>
              </v-col>
              <v-col cols="1" class="py-1">
                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="leftSearch">
                  <v-icon v-if="showLeft">mdi-magnify</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <!--left table-->
            <v-row align="center" justify="center">
              <v-col cols="12">
                <v-card tile>
                  <DataGridView
                    ref="grdLeft"
                    :header="grdLeftHeader"
                    sel_procedure="AC_SEL_6050120_MST_SEARCH"
                    select_mode="Single"
                    :filter_paras="[
                      this.selectedCompany,
                      this.from_date,
                      this.to_date,
                      this.selectedStatus,
                      this.txtSearchSeq,
                      this.txtSearchVoucherNo,
                      this.txtSearchInvoiceNo,
                      this.searchSuplierPK
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellClickData="onCellClickGridLeft"
                  />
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
              <!-- row 1 -->
              <v-row dense>
                <v-col cols="3">
                  <div class="d-flex">
                    <v-btn icon tile color="success" :disabled="isProcessing" @click="toggleLeft">
                      <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
                      <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
                    </v-btn>
                    <v-select
                      class="pr-4"
                      dense
                      hide-details
                      background-color="yellow lighten-4"
                      validate-on-blur
                      :rules="validationRule.require"
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('company')"
                      :items="companyList"
                      v-model="mstData.TCO_COMPANY_PK"
                    ></v-select>
                  </div>
                </v-col>
                <v-col cols="1">
                  <v-checkbox
                    hide-details
                    dense
                    class="mt-0"
                    true-value="Y"
                    false-value="N"
                    v-model="mstData.AUTO_YN"
                    :label="$t('auto')"
                  ></v-checkbox>
                </v-col>
                <v-col cols="2">
                  <v-select
                    dense
                    hide-details
                    validate-on-blur
                    :rules="validationRule.require"
                    item-value="CODE"
                    item-text="NAME"
                    :label="$t('voucher_type')"
                    :items="voucherList"
                    v-model="mstData.VOUCHER_TYPE"
                  ></v-select>
                </v-col>
                <v-col cols="2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :disabled="mstData.AUTO_YN == 'Y'"
                    :label="$t('voucher_no')"
                    v-model="mstData.VOUCHER_NO"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('seq')"
                    @keypress.enter="searchMasterSeq(mstData.TAC_HGTRH_PK)"
                    v-model="mstData.TAC_HGTRH_PK"
                  ></v-text-field>
                </v-col>
                <v-col cols="3" class="py-0 text-right">
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onAddNew"
                        v-on="on"
                      >
                        <v-icon>mdi-plus-box</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("new") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="btnStatus || isProcessing"
                        @click="onSave"
                        v-on="on"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        color="error"
                        :disabled="
                          (mstData.TR_STATUS != '2' &&
                            mstData.TR_STATUS != '1') ||
                            isProcessing
                        "
                        @click="onDelete"
                        v-on="on"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onCopy"
                        v-on="on"
                      >
                        <v-icon>mdi-content-copy</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("copy") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>

              <!-- row 2 -->
              <v-row dense>
                <v-col cols="2">
                  <datePicker
                    :label="$t('transaction_date')"
                    :rules="validationRule.require"
                    :inputValue="mstData.TR_DATE"
                    @returnValue="mstData.TR_DATE = $event"
                  ></datePicker>
                </v-col>
                <v-col cols="2">
                  <v-select
                      clearable
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('status')"
                      :items="statusList"
                      v-model="mstData.TR_STATUS"
                  ></v-select>
                </v-col>
                <v-col cols="2" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    
                    :label="$t('invoice_no')"
                    v-model="mstData.INVOICE_NO"
                  ></v-text-field>
                </v-col>
                <v-col cols="2">
                  <datePicker
                    :rules="validationRule.require"
                    :label="$t('invoice_date')"
                    :inputValue="mstData.INVOICE_DATE"
                    @returnValue="mstData.INVOICE_DATE = $event"
                  ></datePicker>
                </v-col>
                <v-col cols="1">
                  <v-select
                    dense
                    hide-details
                    item-value="CODE"
                    item-text="NAME"
                    :label="$t('report_type')"
                    :items="reportTypeList"
                    v-model="selectedReportType"
                  ></v-select>
                </v-col>
                <v-col cols="3" class="py-0 text-right">
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        color="success"
                        :disabled="mstData.TR_STATUS != '1' || isProcessing"
                        @click="onConfirm"
                        v-on="on"
                      >
                        <v-icon>mdi-check-circle</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("confirm") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        color="error"
                        :disabled="mstData.TR_STATUS != '2' || isProcessing"
                        @click="onCancel"
                        v-on="on"
                      >
                        <v-icon>mdi-cancel</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("cancel") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onReplicate"
                        v-on="on"
                      >
                        <v-icon>mdi-content-duplicate</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("replicate") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        color="success"
                        :disabled="isProcessing"
                        @click="print"
                        v-on="on"
                      >
                        <v-icon>mdi-file-excel</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("export_excel") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>

              <!-- row 3 -->
              <v-row dense>
                <v-col cols="4" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('supplier')"
                    @dblclick="openPartnerDialog('supplier')"
                    v-model="mstData.VENDOR_NM"
                  ></v-text-field>
                </v-col>  
                <v-col cols="2">
                  <v-select 
                    dense 
                    cache-items 
                    hide-details 
                    item-value="CODE" 
                    item-text="NAME" 
                    :label="$t('serial_no')" 
                    :items="serialNoList" v-model="mstData.SERIAL_NO"></v-select>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    dense
                    hide-details
                    readonly
                    :label="$t('book_ccy')"
                    v-model="txtBookCCY"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    dense
                    hide-details
                    readonly
                    :label="$t('book_ex_rate')"
                    v-model="mstData.BK_RATE"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <v-select
                    dense
                    hide-details
                    validate-on-blur
                    :rules="validationRule.require"
                    item-value="CODE"
                    item-text="CODE"
                    :label="$t('tr_ccy')"
                    :items="transCCYList"
                    v-model="mstData.TR_CCY"
                  ></v-select>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    dense
                    hide-details
                    :label="$t('trans_ex_rate')"
                    v-model="mstData.TR_RATE"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    dense
                    hide-details
                    readonly
                    :label="$t('vat_ccy')"
                    v-model="txtVatCCY"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    dense
                    hide-details
                    readonly
                    :label="$t('vat_ex_rate')"
                    v-model="mstData.VAT_EX_RATE"
                  ></v-text-field>
                </v-col>
              </v-row>
              
              <!-- row 4 -->
              <v-row dense>   
                <v-col cols="4" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('ap')"
                    @dblclick="openPartnerDialog('ap')"
                    v-model="mstData.AP_NM"
                  ></v-text-field>
                </v-col> 
                 <v-col cols="3">
                  <v-text-field
                    dense
                    hide-details
                    readonly
                    :label="$t('account_ap')"
                    v-model="mstData.AC_NM"
                    @dblclick="openAccountDialog('ap-account')"
                  ></v-text-field>
                </v-col> 
                <v-col cols="2">
                  <v-select
                    class="pr-4"
                    dense
                    hide-details
                    validate-on-blur
                    :rules="validationRule.require"
                    item-value="CODE"
                    item-text="NAME"
                    :label="$t('vat_rate')"
                    :items="vatList"
                    v-model="mstData.VAT_RATE"
                  ></v-select>
                </v-col>
                <v-col cols="1">
                <v-select
                  dense
                  hide-details
                  validate-on-blur
                  :rules="validationRule.require"
                  item-value="CODE"
                  item-text="CODE"
                  :label="$t('order_ccy')"
                  :items="transCCYList"
                  v-model="mstData.ORDER_CCY"
                ></v-select>
                </v-col>
                <v-col cols="1">
                  <v-text-field
                    dense
                    hide-details
                    :label="$t('trans_ex_rate')"
                    v-model="mstData.ORDER_TRRATE"
                  ></v-text-field>
                </v-col>
              </v-row>

              <!-- row 5 -->
              <v-row dense>
                <v-col cols="4" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('paid_to')"
                    @dblclick="openPartnerDialog('paidto')"
                    v-model="mstData.PAYTO_NM"
                  ></v-text-field>
                </v-col>
                <v-col cols="2" class="py-2">
                    <v-text-field
                      v-model="mstData.TAC_CRCONTRACT_PK"
                      v-show="false"
                    ></v-text-field>
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('contract_no')"
                      v-model="mstData.CONTRACT_NO"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="2" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('recv_person')"
                    v-model="mstData.RECV_PERSON"
                  ></v-text-field>
                </v-col>  
                <v-col cols="2" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('declare_no')"
                    v-model="mstData.DECLARE_NO"
                  ></v-text-field>
                </v-col>
                <v-col cols="2" class="py-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('tr_enclose')"
                    v-model="mstData.TR_ENCLOSE"
                  ></v-text-field>
                </v-col>
              </v-row>

              <!-- row 6 -->
              <v-row dense>
                <v-col cols="2">
                  <v-text-field
                    readonly
                    dense
                    hide-details
                    validate-on-blur
                    :rules="validationRule.require"
                    background-color="yellow lighten-4"
                    :label="$t('trans_type')"
                    v-model="mstData.TRANS_NAME"
                  ></v-text-field>
                </v-col>
                <v-col cols="4">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('description')"
                    v-model="mstData.DESCRIPTION"
                  ></v-text-field>
                </v-col>
                <v-col cols="4">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('description_local')"
                    v-model="mstData.DESCRIPTION_LOCAL"
                  ></v-text-field>
                </v-col>
                <v-col cols="1" >
                  <v-text-field
                    readonly
                    clearable
                    dense
                    hide-details
                    :label="$t('duration')"
                    v-model="mstData.DURATION"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <datePicker
                    :rules="validationRule.require"
                    :label="$t('due_date')"
                    :inputValue="mstData.DUE_DATE"
                    @returnValue="mstData.DUE_DATE = $event"
                  ></datePicker>
                </v-col>
              </v-row> 

              <!-- Tabs -->
              <v-row dense>
                <v-col cols="3">
                  <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
                    <v-btn value="tabControl">{{ $t("control") }}</v-btn>
                    <v-btn value="tabItem">{{ $t("item") }}</v-btn>
                  </v-btn-toggle>
                </v-col>
                <v-col cols="2" class="align-self-right">
                  <v-checkbox
                    v-show="selectedTab == 'tabItem'"
                    hide-details
                    dense
                    class="mt-0"
                    true-value="Y"
                    false-value="N"
                    v-model="chkVAT"
                    @change="onSearchD"
                    :label="$t('show_vat')"
                  ></v-checkbox>
                </v-col>
                <v-col cols="2" class="align-self-left">
                  <v-checkbox
                    v-show="selectedTab == 'tabItem'"
                    hide-details
                    dense
                    class="mt-0"
                    true-value="Y"
                    false-value="N"
                    v-model="chkPL"
                    @change="onSearchD"
                    :label="$t('show_pl')"
                  ></v-checkbox>
                </v-col>
                <v-col cols="1" class="align-self-right">
                  <v-checkbox
                    v-show="selectedTab == 'tabItem'"
                    hide-details
                    dense
                    class="mt-0"
                    true-value="Y"
                    false-value="N"
                    v-model="chkCost"
                    @change="onSearchD"
                    :label="$t('cost')"
                  ></v-checkbox>
                </v-col>
                <v-col cols="1" class="align-self-right">
                  <v-checkbox
                    v-show="selectedTab == 'tabItem'"
                    hide-details
                    dense
                    class="mt-0"
                    true-value="Y"
                    false-value="N"
                    v-model="chkGetStock"
                    @change="onSearchD"
                    :label="$t('from_stock')"
                  ></v-checkbox>
                </v-col>
                <v-col cols="3" class="py-0 text-right">
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onAddNewD"
                        v-on="on"
                      >
                        <v-icon>mdi-plus-box</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("new") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="btnStatus || isProcessing"
                        @click="onSaveD"
                        v-on="on"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        color="error"
                        :disabled="
                          (mstData.TR_STATUS != '2' &&
                            mstData.TR_STATUS != '1') ||
                            isProcessing
                        "
                        @click="onDeleteD"
                        v-on="on"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>
              <!-- Data Table -->
              <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                  <v-card tile v-resize="onResize">
                    <DataGridView
                      v-show="selectedTab == 'tabControl'"
                      ref="grdControl"
                      :header="grdControlHeader"
                      sel_procedure="AC_SEL_6050120_CTRLITEM"
                      upd_procedure="AC_UPD_6050120_CTRLITEM"
                      select_mode="Single"
                      :update_paras="[       
                        'PK',   
                        'TAC_ABITEM_PK',           
                        'IN_TYPE' ,             
                        'DATA_TYPE',           
                        'ITEM',         
                        'TAC_CRCA_PK' ,             
                        'ITEM_TABLE_PK',         
                        'ITEM_NM' ,            
                        'TABLE_NM'       
                      ]"
                      :filter_paras="[this.mstData.PK]"
                      :is_allow_paste="false"
                      :max_height="limitHeight * 0.6"
                      @cellDblClick="cellDblClickControl"
                    />
                    <DataGridView
                      v-show="selectedTab == 'tabItem'"
                      ref="grdItem"
                      :header="grdItemHeader"
                      sel_procedure="AC_SEL_6050120_ITEM"
                      upd_procedure="AC_UPD_6050120_ITEM"
                      select_mode="Single"
                      :update_paras="[ 
                        'PK',          
                        'TAC_CRGOODSRTN_PK',         
                        'ORDER_NO',                     
                        'TCO_ITEM_PK',         
                        'ITEM_UOM',                 
                        'U_PRICE',                        
                        'QTY',                        
                        'NET_UPRICE',          
                        'EXT_PRICE',           
                        'BK_AMT',             
                        'TR_AMT',              
                        'NET_TR_AMT',          
                        'NET_BK_AMT',          
                        'TAC_ABACCTCODE_PK',          
                        'DESCRIPTION',              
                        'DESCRIPTION_LOCAL',             
                        'TIN_WAREHOUSE_PK',    
                        'TEX_DECL_DTL_PK',     
                        'TAC_SO_TAKEOUT_AR_PK', 
                        'ORDER_UPRICE',        
                        'ORDER_TRAMT',        
                        'VAT_TR_AMT',          
                        'VAT_BK_AMT',          
                        'VAT_RATE',            
                        'VAT_TAX_AMT',         
                        'TABLE_PK',            
                        'TABLE_NAME',          
                        'TAC_ABPL_PK'    
                      ]"
                      :filter_paras="[this.mstData.PK]"
                      :is_allow_paste="false"
                      :max_height="limitHeight * 0.6"
                      @openpopup="cellDblClickItem"
                    />
                  </v-card>
                </v-col>
              </v-row>
            </v-container>
          </v-form>
        </v-card>
      </v-col>
    </v-row>

    <account-dialog
      ref="accountDialog"
      :multiSelectMode="multiSelectMode"
      @returnAccountInfo="mappingAccount"
    ></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    <cost-center-dialog
      ref="refPLCenter"
      :companyPK="user.TCO_COMPANY_PK"
      @returnData="callBackPLCenter"
    ></cost-center-dialog>
    <dynamic-dialog
      ref="refDynamicDialog"
      :companyPK="user.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :listLabel="selectedTab=='tabItem'?listLabel:'item_group'"
      :listData="selectedTab =='tabItem'?listData:[]"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :autoSearch="autoSearch"
      :multiSelectMode="multiSelectMode"
      @returnData="callBackDynamicDialog"
    ></dynamic-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    DataGridView:           () => import("@/components/control/DataGridView"),
    ConfirmDialog:          () => import("@/components/dialog/ConfirmDialog"),
    DynamicDialog:          () => import("@/components/dialog/DynamicDialog"),
    CostCenterDialog:       () => import("@/components/dialog/CostCenterDialog"),
    accountDialog:          () => import("@/components/dialog/AccountDialog"),
    partnerDialog:          () => import("@/components/dialog/PartnerDialog"),
    transactionTypeDialog:  () => import("@/components/dialog/TransactionTypeDialog"),
    datePicker:             () => import("@/components/control/DatePicker"),
    deleteDialog:           () => import("@/components/dialog/DeleteDialog")
  },
  data: () => ({
    chkVAT: "N",
    chkPL: "N",
    chkCost: "N",
    chkGetStock: "N",
    uomList: [],
    txtSearchSuplier: "",
    searchSuplierPK: "",
    txtVatCCY: "",
    txtVatExRate: "",
    transCCYList: [],
    grdTaxList: [],
    selectedTab: undefined,
    initParaList: [],
    precision: 2,
    formIsValid: undefined,
    statusList: [],
    btnStatus: false,
    moreParas: null,
    autoSearch: false,
    dynamicHeader: [],
    listLabel: "",
    listData: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    multiSelectMode: false,
    mstData: {},
    searchVoucherList: [],
    selectedSearchVoucher: "RV",
    txtSearchInvoiceNo: "",
    txtSearchVoucherNo: "",
    txtSearchSeq: "",
    selectedStatus: "1",
    leftCols: 0,
    ctlCols: 0,
    showLeft: false,
    showCtl: false,
    companyList: [],
    selectedCompany: "",
    voucherList: [],
    orgList: [],
    languageList: [],
    txtBookExRate: "",
    txtOrderRate: "",
    selectedReportType: "",
    txtBookCCY: "",
    reportTypeList: [],
    from_date: "",
    to_date: "",
    exchangeRateList: [],
    selectedRow: null,
    partnerDialogType: "",
    vatList: [],
    mstParas: [],
    itemClickRow: "",
    serialNoList:[],
    bizPlaceList:[],
    deleteProps: [],
  }),

  watch: {
    txtSearchSuplier(val) {
      if (!val) {
        this.searchSuplierPK = "";
      }
    },
    selectedTab(val) {
      if (val == "tabControl") {
        if (this.mstData.PK > 0 && this.$refs.grdControl) {
          this.$refs.grdControl.loadData();
        }
      } else if (val == "tabItem") {
        if (this.mstData.PK > 0 && this.$refs.grdItem) {
          this.$refs.grdItem.loadData();
        }
      }
    },
    async "mstData.TR_DATE"(val) {
      if (val) {
        this.exchangeRateList = await this._getExChangRateList(
          this.selectedCompany,
          this.mstData.TR_DATE
        );
      }
    },
    "mstData.AUTO_YN"(val) {
      if (val == "Y") {
        if (this.mstData.TR_STATUS == "N") {
          this.mstData.VOUCHER_NO = "";
        }
      }
    },
    from_date(val) {
      if (val) {
        this.leftSearch();
      }
    },
    selectedStatus(val) {
      if (!val) {
        this.selectedStatus = "%";
      }
      this.leftSearch();
    },
    async "mstData.TCO_COMPANY_PK"(val) {
      if (!val) {
        this.orgList = await this._getOrg(val);
      }
    },
    "mstData.PARTNER_NAME"(val) {
      if (!val) {
        this.mstData.VENDOR_PK = "";
      }
    },
    async "mstData.TR_CCY"(val) {
      this.mstData.TR_RATE = await this._getExchangeRate(
        this.to_date,
        this.selectedCompany,
        val
      );
    },
    "mstData.TR_STATUS"(val) {
      if (val == "0" || val == "2" || val == "3") {
        this.btnStatus = true;
      } else {
        this.btnStatus = false;
      }
    },
  },
  async created() {
    this.companyList = await this._getCompanyByUser(this.user.PK);
    this.selectedCompany =
      this.user.TCO_COMPANY_PK > 0
        ? this.user.TCO_COMPANY_PK
        : this.companyList[0].PK;
    const self = this;

    const commoncode = await this._getCommonCode2(
      [
        "ACAB0110",
        "EACAB038",
        "COAB0070",
        "GFQC0016",
        "ACBG0010",
        "APVATRATE",
        "ACBG0040",
      ],
      this.selectedCompany
    );

    this.transCCYList = commoncode[0];
    let vatList = commoncode[1];
    this.languageList = commoncode[2];
    this.reportTypeList = commoncode[3];
    this.statusList = commoncode[4];
    this.vatList = commoncode[5];
    const result = commoncode[6];
    result.forEach((e) => {
      if (e.DEF_YN == "Y") {
        self.txtBookCCY = e.CODE;
        self.precision = e.VAL3;
        self.mstData.TR_CCY = e.CODE;
      }
    });
    this.txtVatCCY = vatList[0].CODE;
    this.txtVatExRate = await this._getExchangeRate(
      this.to_date,
      this.selectedCompany,
      this.txtVatCCY
    );
    this.searchVoucherList = await this._callProcedure("ac_sel_voucher_type", [
      this.selectedCompany,
      "ACBG0130",
      "AR",
    ]);
    this.listData = await this._callProcedure("lg_sel_itemgroup_list", [
      this.selectedCompany,
    ]);
    this.initParaList = await this._callProcedure("ac_sel_6050120_initpara", [
      this.selectedCompany,
      "EACAB011",
      "6050120",
    ]);
    this.uomList = await this._callProcedure("lg_lst_uom", [
      this.selectedCompany,
    ]);
    if(this.initParaList.length > 0 && this.initParaList[0].TR_TYPE){
        this.mstData.TRANS_NAME =   this.initParaList[0].TR_TYPE + " - " + this.initParaList[0].TR_TPNM;
        this.mstData.TAC_ABTRTYPE_PK = this.initParaList[0].PK;
        this.mstData.AC_NM =   this.initParaList[0].AC_CD + " - " + this.initParaList[0].AC_NM;
        this.mstData.TAC_ABACCTCODE_PK = this.initParaList[0].TAC_ABACCTCODE_PK;
    
        this.selectedSearchVoucher = this.searchVoucherList[0].CODE;
        this.mstData.VOUCHER_TYPE = this.selectedSearchVoucher;
        this.voucherList = [...this.searchVoucherList];
        this.orgList = await this._getOrg(this.selectedCompany);

        this.mstData.TR_CCY = self.mstData.TR_CCY;
        this.txtBookExRate = await this._getExchangeRate(
          this.to_date,
          this.selectedCompany,
          this.txtBookCCY
        );

     this.bizPlaceList = await this._callProcedure('SYS_SEL_BIZ_PLACE', [
      this.selectedCompany
    ]);
    
     this.serialNoList    = await this._callProcedure("AC_SERIAL_NO_EI_V2", [
      this.selectedCompany, this.bizPlaceList[0].PK
    ]);
    
      this.initPara();
      this.initMasterData();
    }
  },
  computed: {
    rightCols() {
      return 12 - this.leftCols;
    },
    grdLeftHeader() {
      self = this;
      const head1 = [
        {
          dataField: "TAC_HGTRH_PK",
          caption: this.$t("seq"),
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "VOUCHER_NO",
          caption: this.$t("voucher_no"),
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "TR_DATE",
          caption: this.$t("tr_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "INVOICE_NO",
          caption: this.$t("invoice_no"),
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "VENDOR_CD",
          caption: this.$t("vendor_cd"),
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "VENDOR_NM",
          caption: this.$t("vendor_nm"),
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "STORAGE_FAMT",
          caption: this.$t("total_transaction_amt"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 2)}`;
          },
          width: "auto",
          allowEditing: false,
        },
        {
          dataField: "STORAGE_AMT",
          caption: this.$t("total_book_amt"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 2)}`;
          },
          width: "auto",
          allowEditing: false,
        },
      ];
      return head1;
    },
    grdControlHeader() {
      const head1 = [
        {
          dataField: "ITEM_NM",
          caption: this.$t("item_alias"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_LNM",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "ITEM",
          caption: this.$t("item_name"),
          allowEditing: true,
        },
      ];
      return head1;
    },
    grdItemHeader() {
      const self = this;
      let head1 = [];
      if (this.chkVAT == "N" && this.chkPL == "N") {
        head1 = [
          {
            dataField: "ORDER_NO",
            caption: this.$t("order_no"),
            allowEditing: true,
          },
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
          },
          {
            dataField: "WAREHOUSE",
            caption: this.$t("warehouse"),
          },
          {
            dataField: "ITEM_UOM",
            caption: this.$t("unit"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.uomList,
            },
          },
          {
            dataField: "U_PRICE",
            caption: this.$t("u_price"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "QTY",
            caption: this.$t("qty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            setCellValue: function (newData, value, currentRowData) {
              newData.QTY = value;
              newData.NET_UPRICE =  newData.QTY * currentRowData.U_PRICE;
              newData.EXT_PRICE  =  newData.QTY * currentRowData.U_PRICE;

              newData.TR_NET_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_NET_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.NET_TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.NET_BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.VAT_TR_AMT = Math.round( (parseInt(currentRowData.VAT_RATE) / 100) * newData.TR_NET_AMT,2);
              newData.VAT_BK_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.mstData.BK_RATE),  self.precision );
              newData.VAT_TAX_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.txtVatExRate), self.precision );
            },
          },
          {
            dataField: "NET_UPRICE",
            caption: this.$t("net_uprice"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            allowEditing: false,
          },
          {
            dataField: "EXT_PRICE",
            caption: this.$t("ext_price"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            allowEditing: false,
          },
          {
            dataField: "TR_AMT",
            caption: this.$t("tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "BK_AMT",
            caption: this.$t("bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
          },
          {
            dataField: "NET_TR_AMT",
            caption: this.$t("net_tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "NET_BK_AMT",
            caption: this.$t("net_bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
          },
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            allowEditing: false,
          },
          {
            dataField: "DESCRIPTION",
            caption: this.$t("description"),
          },
          {
            dataField: "DESCRIPTION_LOCAL",
            caption: this.$t("description_local"),
          },
        ];
      } else if (this.chkVAT == "Y" && this.chkPL == "N") {
        head1 = [
          {
            dataField: "ORDER_NO",
            caption: this.$t("order_no"),
            allowEditing: true,
          },
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
          },
          {
            dataField: "WAREHOUSE",
            caption: this.$t("warehouse"),
          },
          {
            dataField: "ITEM_UOM",
            caption: this.$t("unit"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.uomList,
            },
          },
          {
            dataField: "U_PRICE",
            caption: this.$t("u_price"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "QTY",
            caption: this.$t("qty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            setCellValue: function (newData, value, currentRowData) {
              newData.QTY = value;
              newData.NET_UPRICE =  newData.QTY * currentRowData.U_PRICE;
              newData.EXT_PRICE  =  newData.QTY * currentRowData.U_PRICE;

              newData.TR_NET_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_NET_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.NET_TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.NET_BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.VAT_TR_AMT = Math.round( (parseInt(currentRowData.VAT_RATE) / 100) * newData.TR_NET_AMT,2);
              newData.VAT_BK_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.mstData.BK_RATE),  self.precision );
              newData.VAT_TAX_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.txtVatExRate), self.precision );
            },
          },
          {
            dataField: "NET_TR_AMT",
            caption: this.$t("net_tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "NET_BK_AMT",
            caption: this.$t("net_bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
          },
          {
            dataField: "TR_AMT",
            caption: this.$t("tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            allowEditing: false,
          },
          {
            dataField: "BK_AMT",
            caption: this.$t("bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
            allowEditing: false,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            allowEditing: false,
          },
          {
            dataField: "VAT_RATE",
            caption: this.$t("vat_rate"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.vatList,
            },
          },
          {
            dataField: "VAT_TR_AMT",
            caption: this.$t("vat_tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "VAT_BK_AMT",
            caption: this.$t("vat_bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "VAT_TAX_AMT",
            caption: this.$t("vat_tax_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "DESCRIPTION",
            caption: this.$t("description"),
          },
          {
            dataField: "DESCRIPTION_LOCAL",
            caption: this.$t("description_local"),
          },
          {
            dataField: "VAT_AC_CD",
            caption: this.$t("vat_account_code"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "VAT_AC_NM",
            caption: this.$t("vat_account_name"),
            allowEditing: false,
          },
          {
            dataField: "VAT_DESCRIPTION",
            caption: this.$t("vat_description"),
          },
          {
            dataField: "VAT_DESCRIPTION_LOCAL",
            caption: this.$t("vat_description_local"),
          },
        ];
      } else if (this.chkVAT == "N" && this.chkPL == "Y") {
        head1 = [
          {
            dataField: "ORDER_NO",
            caption: this.$t("order_no"),
            allowEditing: true,
          },
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
          },
          {
            dataField: "WAREHOUSE",
            caption: this.$t("warehouse"),
          },
          {
            dataField: "ITEM_UOM",
            caption: this.$t("unit"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.uomList,
            },
          },
          {
            dataField: "U_PRICE",
            caption: this.$t("u_price"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "QTY",
            caption: this.$t("qty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            setCellValue: function (newData, value, currentRowData) {
              newData.QTY = value;
              newData.NET_UPRICE =  newData.QTY * currentRowData.U_PRICE;
              newData.EXT_PRICE  =  newData.QTY * currentRowData.U_PRICE;

              newData.TR_NET_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_NET_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.NET_TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.NET_BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.VAT_TR_AMT = Math.round( (parseInt(currentRowData.VAT_RATE) / 100) * newData.TR_NET_AMT,2);
              newData.VAT_BK_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.mstData.BK_RATE),  self.precision );
              newData.VAT_TAX_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.txtVatExRate), self.precision );
            },
          },
          {
            dataField: "TR_AMT",
            caption: this.$t("trans_net_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "BK_AMT",
            caption: this.$t("book_net_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "NET_TR_AMT",
            caption: this.$t("net_tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "NET_BK_AMT",
            caption: this.$t("net_bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
          },
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            allowEditing: false,
          },
          {
            dataField: "PL_CD",
            caption: this.$t("pl_cd"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "PL_NM",
            caption: this.$t("pl_nm"),
            allowEditing: false,
          },
          {
            dataField: "REMARK",
            caption: this.$t("description"),
          },
          {
            dataField: "REMARK2",
            caption: this.$t("description_local"),
          },
        ];
      } else if (this.chkVAT == "Y" && this.chkPL == "Y") {
        head1 = [
          {
            dataField: "ORDER_NO",
            caption: this.$t("order_no"),
            allowEditing: true,
          },
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
          },
          {
            dataField: "WAREHOUSE",
            caption: this.$t("warehouse"),
          },
          {
            dataField: "ITEM_UOM",
            caption: this.$t("unit"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.uomList,
            },
          },
          {
            dataField: "U_PRICE",
            caption: this.$t("u_price"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "QTY",
            caption: this.$t("qty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
            setCellValue: function (newData, value, currentRowData) {
              newData.QTY = value;
              newData.NET_UPRICE =  newData.QTY * currentRowData.U_PRICE;
              newData.EXT_PRICE  =  newData.QTY * currentRowData.U_PRICE;

              newData.TR_NET_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_NET_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.NET_TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.NET_BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.TR_AMT =  newData.QTY * currentRowData.U_PRICE;
              newData.BK_AMT =  newData.TR_NET_AMT *  (self.mstData.TR_RATE / self.mstData.BK_RATE);

              newData.VAT_TR_AMT = Math.round( (parseInt(currentRowData.VAT_RATE) / 100) * newData.TR_NET_AMT,2);
              newData.VAT_BK_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.mstData.BK_RATE),  self.precision );
              newData.VAT_TAX_AMT = Math.round( newData.VAT_TR_AMT * (self.mstData.TR_RATE / self.txtVatExRate), self.precision );
            },
          },
          {
            dataField: "TR_AMT",
            caption: this.$t("tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "BK_AMT",
            caption: this.$t("bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
           {
            dataField: "NET_TR_AMT",
            caption: this.$t("net_tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "NET_BK_AMT",
            caption: this.$t("net_bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
          },
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            allowEditing: false,
          },
          {
            dataField: "VAT_RATE",
            caption: this.$t("vat_rate"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.vatList,
            },
          },
          {
            dataField: "VAT_TR_AMT",
            caption: this.$t("vat_tr_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "VAT_BK_AMT",
            caption: this.$t("vat_bk_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "VAT_TAX_AMT",
            caption: this.$t("vat_tax_amt"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
          },
          {
            dataField: "PL_CD",
            caption: this.$t("pl_cd"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "PL_NM",
            caption: this.$t("pl_nm"),
            allowEditing: false,
          },

          {
            dataField: "REMARK",
            caption: this.$t("description"),
          },
          {
            dataField: "REMARK2",
            caption: this.$t("description_local"),
          },
          {
            dataField: "VAT_AC_CD",
            caption: this.$t("vat_account_code"),
            allowEditing: false,
            cellTemplate: "popup",
          },
          {
            dataField: "VAT_AC_NM",
            caption: this.$t("vat_account_name"),
            allowEditing: false,
          },
          {
            dataField: "VAT_DESCRIPTION",
            caption: this.$t("vat_description"),
          },
          {
            dataField: "VAT_DESCRIPTION_LOCAL",
            caption: this.$t("vat_description_local"),
          },
        ];
      }

      return head1;
    },
    limitHeight() {
      return this.windowHeight - 300;
    },
    limitHeightLeft() {
      return this.limitHeight;
    },
    limitHeightRight() {
      return this.limitHeight * 0.6 + 20;
    },
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onAddNewD() {
      if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
        return this.showNotification(
          "warning",
          this.$t("cannot_modify_this_slip"),
          "",
          5000
        );
      }

      if (this.mstData.TR_STATUS == "N") {
        this.onSave();
      }
      if (this.selectedTab == "tabControl") {
        this.dialogTitle = this.$t("control_item");
        this.codeLabel = this.$t("item_name");
        this.nameLabel = this.$t("item_name_local");
        this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
        this.procedure = "ac_sel_6050120_ctl_item_popup";
        this.moreParas = null;
        this.autoSearch = true;
        this.multiSelectMode = true;
        this.$refs.refDynamicDialog.dialogIsShow = true;
      } else if (this.selectedTab == "tabItem") {
        if (this.chkGetStock == "N") {
          this.listData = await this._callProcedure("lg_sel_itemgroup_list", [
            this.selectedCompany,
          ]);
          this.dialogTitle = this.$t("item_code");
          this.listLabel = this.$t("item_group");
          this.codeLabel = this.$t("item_code");
          this.nameLabel = this.$t("item_name");
          this.dynamicHeader = this.BuildDynamicHeader("TLG_IT_ITEM");
          this.procedure = "lg_sel_item_dynamic_dlg";
          this.moreParas = null;
          this.autoSearch = true;
          this.multiSelectMode = true;
          this.$refs.refDynamicDialog.dialogIsShow = true;
        } else {
          this.listData = []
          this.dialogTitle = this.$t("control_item");
          this.codeLabel = this.$t("item_name");
          this.nameLabel = this.$t("item_name_local");
          this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
          this.procedure = "ac_sel_6050040_ctl_item_popup";
          this.moreParas = null;
          this.autoSearch = true;
          this.multiSelectMode = true;
          this.$refs.refDynamicDialog.dialogIsShow = true;
        }
      }
    },
    onSaveD() {
      if (this.mstData.TR_STATUS == "N") {
        onSave();
      }
      if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
        return this.showNotification(
          "warning",
          this.$t("cannot_modify_this_slip"),
          "",
          5000
        );
      }
      for (let i = 0 ; i< this.$refs.grdItem.getDataSource().length; i++ )
      {
        if (this.$refs.grdItem.getDataSource()[i].TAC_ABACCTCODE_PK == "" ||this.$refs.grdItem.getDataSource()[i].TAC_ABACCTCODE_PK == null ) {
          return this.showNotification(
            "warning",
            this.$t("please_input_account"),
            "",
            5000
          );
        }
      }
      if (this.selectedTab == "tabControl") {
        this.$refs.grdControl.saveData();
      } else if (this.selectedTab == "tabItem") {
        this.$refs.grdItem.saveData();
      }
    },
    onDeleteD() {
      if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
        return this.showNotification(
          "warning",
          this.$t("cannot_modify_this_slip"),
          "",
          5000
        );
      }
      if (this.selectedTab == "tabControl") {
        this.$refs.grdControl.deleteRows();
      } else if (this.selectedTab == "tabItem") {
        this.$refs.grdItem.deleteRows();
      }
    },
    cellDblClickItem(row) {
      //console.log(row);
      this.itemClickRow = row;
      this.multiSelectMode = false;
      if (
        row.column.dataField == "AC_CD" ||
        row.column.dataField == "VAT_AC_CD"
      ) {
        this.$refs.accountDialog.dialogIsShow = true;
      } else if (row.column.dataField == "PL_CD") {
        this.$refs.refPLCenter.dialogIsShow = true;
      }
    },
    BuildDynamicHeader(p_table_nm) {
      let header = [];
      if (p_table_nm == "TAC_ABITEM") {
        header = [
          {
            dataField: "CODE",
            caption: this.codeLabel,
          },
          {
            dataField: "NAME",
            caption: this.nameLabel,
          },
        ];
        return header;
      } else if (p_table_nm == "TAC_EMPLOYEE_ADV") {
        header = [
          {
            dataField: "ORG_NM",
            caption: this.$t("organization_name"),
          },
          {
            dataField: "CODE",
            caption: this.$t("employee_id"),
          },
          {
            dataField: "NAME",
            caption: this.$t("full_name"),
          },
          {
            dataField: "FULL_FNAME",
            caption: this.$t("full_fname"),
          },
          {
            dataField: "JOIN_DT",
            caption: this.$t("join_date"),
          },
          {
            dataField: "PL_NM",
            caption: this.$t("pl_name"),
          },
        ];
        return header;
      } else if (p_table_nm == "TAC_ABDEPOMT") {
        header = [
          {
            dataField: "CODE",
            caption: this.codeLabel,
          },
          {
            dataField: "NAME",
            caption: this.nameLabel,
          },
          {
            dataField: "ACCOUNT_NO",
            caption: this.$t("account_no"),
          },
          {
            dataField: "CCY",
            caption: this.$t("ccy"),
          },
          {
            dataField: "BRANCH",
            caption: this.$t("branch"),
          },
        ];
        return header;
      } else if (p_table_nm == "TLG_IT_ITEM") {
        header = [
          {
            dataField: "ITEM_CODE",
            caption: this.codeLabel,
          },
          {
            dataField: "ITEM_NAME",
            caption: this.nameLabel,
          },
          {
            dataField: "ITEM_UOM",
            caption: this.$t("item_uom"),
          },
          {
            dataField: "ITEMGRP_NAME",
            caption: this.$t("item_grp"),
          },
          {
            dataField: "DESCRIPTION",
            caption: this.$t("description"),
          },
        ];
        return header;
      }
    },
    onChangeCCY(newData, value, currentRowData) {
      const ex_rate = this.getExchangeRate(value);
      if (ex_rate > 0 && ex_rate != undefined) {
        newData.CCY = value;
        newData.TR_RATE = ex_rate;
        newData.BK_AMT = Math.round(
          (currentRowData.TR_AMT * newData.TR_RATE) / currentRowData.BK_EX_RATE,
          2
        );
      } else {
        this.showNotification(
          "danger",
          this.$t("not_found_ex_rate") + "[" + value + "]",
          "",
          3000
        );
      }
    },
    initPara() {
      this.mstParas = [
        "_rowstatus",                              
        "PK",            
        "TCO_COMPANY_PK",         
        "VOUCHER_TYPE",           
        "AUTO_YN",                
        "VOUCHER_NO",             
        "TR_DATE",                
        "TR_STATUS",              
        this.user.PK,          
        "VENDOR_PK",      
        "VENDOR_CD",            
        "AP_PK",      
        "PAYTO_PK",  
        "BK_RATE",                
        "TR_CCY",                 
        "TR_RATE",                
        "TAC_ABACCTCODE_PK",      
        "SERIAL_NO",              
        "INVOICE_NO",             
        "DECLARE_NO",                
        "DUE_DATE",               
        "DESCRIPTION",                 
        "DESCRIPTION_LOCAL",                
        "TAC_ABTRTYPE_PK",        
        "TCO_DEPT_PK",                
        "TAC_CRCONTRACT_PK",      
        "INVOICE_DATE",           
        "RECV_PERSON",            
        "TR_SEQ",                 
        "ORDER_CCY",              
        "ORDER_TRRATE",           
        "ORDER_TRAMT",            
        "VAT_RATE"               
      ];
    },
    initMasterData() {
      this.mstData = {
        _rowstatus: "i",
        PK: "",
        TAC_HGTRH_PK: "",
        CRT_BY: "",
        CRT_DT: "",
        MOD_BY: "",
        MOD_DT: "",
        DESCRIPTION: "",
        DESCRIPTION_LOCAL: "",
        DESCRIPTION_FOREIGN: "",
        TR_ENCLOSE: "",
        TCO_ORG_PK: this.user.TCO_ORG_PK > 0 ? this.user.TCO_ORG_PK : this.mstData.TCO_ORG_PK,
        VENDOR_NM: "",
        VENDOR_PK: "",
        DELIVERY_NM: "",
        DELIVERY_PK: "",
        AP_NM: "",
        AP_PK: "",
        PAYTO_NM: "",
        PAYTO_PK: "",
        BK_RATE: this.txtBookExRate,
        VAT_EX_RATE: this.txtVatExRate,
        TR_CCY: this.txtBookCCY,
        TR_RATE: this.mstData.TR_RATE,
        AC_NM: this.initParaList[0].AC_CD + " - " + this.initParaList[0].AC_NM,
        TAC_ABACCTCODE_PK: this.initParaList[0].TAC_ABACCTCODE_PK,
        TCO_COMPANY_PK: this.selectedCompany,
        AUTO_YN: "Y",
        TRANS_NAME: this.initParaList.length ? this.initParaList[0].TR_TYPE + " - " + this.initParaList[0].TR_TPNM : "",
        TAC_ABTRTYPE_PK: this.initParaList.length  ? this.initParaList[0].PK : "",
        TR_STATUS: "1",
        VOUCHER_NO: "",
        VOUCHER_TYPE: this.selectedSearchVoucher,
        DUE_DATE: this._CurrentDate(),
        INVOICE_DATE: this._CurrentDate(),
        TR_DATE: this._CurrentDate(),
        INVOICE_NO: "",
        SERIAL_NO: this.serialNoList[0].CODE,
        VAT_RATE: "0",
        ORDER_CCY:this.txtBookCCY,
        ORDER_TRRATE:this.txtBookExRate

      };
      if(this.$refs.grdControl === undefined)
      {
        this.$refs.grdControl.Clear();
      }
      if(this.$refs.grdItem === undefined)
      {
        this.$refs.grdItem.Clear();
      }
      
    },
    onAddNew() {
      this.initMasterData();
    },
    async onSave() {
      if (!this.$refs.entryForm.validate()) {
        return this.showNotification(
          "warning",
          this.$t("please_input_required_fields", "common"),
          ""
        );
      }
      if (this.mstData.AUTO_YN == "N" && this.mstData.VOUCHER_NO == '') {
        return this.showNotification(
          "danger",
          this.$t("please_input_voucher_no"),
          "",
          4000
        );
      }
      if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
        return this.showNotification(
          "warning",
          this.$t("slip_was_confirmed_or_approved_cannot_change"),
          "",
          4000
        );
      }
      if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
        this.mstData._rowstatus = "u";
      }

      const dso = {
        type: "control",
        selpro: "ac_sel_6050120_master",
        updpro: "ac_upd_6050120_master",
        para: [this.mstData.PK],
        elname: this.mstParas,
        data: this.mstData,
      };
      let row = await this._dsoCall(dso, "update", false);
      if (row) {
        this.mstData = { ...row };
        if (this.mstData.PK > 0 && this.$refs.grdControl) {
          this.$refs.grdControl.loadData();
          this.$refs.grdItem.loadData();
        }
      }
    },
    async onDelete() {
      // this.onCancel();
      if (this.mstData.TR_STATUS == "0") {
        return this.showNotification(
          "warning",
          this.$t("cannot_delete_ap"),
          "",
          5000
        );
      }
       if (!this.mstData.PK) {
            return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_node_first', 'common'))
        }
        this.$refs.deleteDialog.dialogIsShow = true
        this.deleteProps = {
            proc: "ac_upd_6050120_master",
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
              ""   
              ],
            arrayName: 'treeList'
        }
      
    },
    async onConfirm() {
      if (!this.mstData.PK) {
        return this.showNotification(
          "warning",
          this.$t("please_save_data_firstly"),
          "",
          5000
        );
      }
      this.action = "confirm";
      this.$refs.refConfirmDialog.showConfirm(
        this.$t("do_you_want_confirm_this_slip")
      );
    },
    async confirmMaster(p_item) {
      if (this.action == "confirm") {
        if (!this.mstData.PK) {
          return this.showNotification(
            "warning",
            this.$t("please_save_data_firstly"),
            "",
            5000
          );
        }
        const dso = {
          type: "process",
          updpro: "ac_pro_6050120_confirm",
          para: [this.mstData.PK, "1"],
        };
        const result = await this._dsoCall(dso, "process", false);
        if (result != undefined && result && result[0].STATUS) {
          this.showNotification(
            "success",
            this.$t(result[0].STATUS),
            "",
            5000
          );
          this.searchMaster(this.mstData.PK);
        }
      } else if (this.action == "cancel") {
        const dso = { 
          type: "process",
          updpro: "ac_pro_6050120_cancel",
          para: [this.mstData.PK,"1",p_item],
        };
        const result = await this._dsoCall(dso, "process", false);
        if (result != undefined && result && result[0].STATUS) {
          this.showNotification(
            "success",
            this.$t(result[0].STATUS),
            "",
            5000
          );
          this.searchMaster(this.mstData.PK);
        }
      } else if (this.action == "copy") {
        const dso = {
          type: "process",
          updpro: "ac_sel_6050120_copy_master",
          para: [this.mstData.PK],
        };
        const result = await this._dsoCall(dso, "process", false);
        if (result != undefined && result && result[0].PK > 0) {
          this.showNotification(
            "success",
            this.$t("copy_sucessfull"),
            "",
            5000
          );
          this.searchMaster(result[0].PK);
        }
      }
    },
    async onCancel() {
      if (this.mstData.TR_STATUS == "0") {
        return this.showNotification(
          "warning",
          this.$t("cannot_cancel_slip_approved"),
          "",
          5000
        );
      }
      this.action = "cancel";
      this.$refs.refConfirmDialog.showConfirm(
        this.$t("do_you_want_cancel_this_slip"),"warning",true
      );
    },
    async onReplicate() {
      this.onCopy();
    },
    async onCopy() {
      if (!this.mstData.PK) {
        return this.showNotification(
          "warning",
          this.$t("please_save_data_firstly"),
          "",
          5000
        );
      }
      this.action = "copy";
      this.$refs.refConfirmDialog.showConfirm(
        this.$t("do_you_want_copy_this_slip")
      );
    },
    validateControl() {
      for (let i = 0; i < this.ctlList.length; i++)
        if (this.ctlList[i].MANDATORY_YN == "Y" && !this.ctlList[i].ITEM_CODE) {
          this.showNotification(
            "danger",
            `Field ${this.$t("item_code")} at row ${
              this.ctlList[i].ITEM_ALIAS
            } must not empty!`,
            "",
            10000
          );
          return false;
        }
      return true;
    },
    async onCellClickGridLeft(item) {
      // console.log(item);
      await this.searchMaster(item.PK);
    },
    cellDblClickControl(row) {
      if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
        return this.showNotification(
          "warning",
          this.$t("cannot_modify_this_slip"),
          "",
          5000
        );
      }
      if (row.column.dataField !== "ITEM") {
        this.selectedRow = { ...row };
        this.dialogTitle = this.$t("control_item");
        this.codeLabel = this.$t("item_name");
        this.nameLabel = this.$t("item_name_local");
        this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
        this.procedure = "ac_sel_6050120_ctl_item_popup";
        this.moreParas = null;
        this.autoSearch = true;
        this.multiSelectMode = false;
        this.$refs.refDynamicDialog.dialogIsShow = true;
      }
    },
    async leftSearch() {
      if (this.$refs.grdLeft != undefined) {
        await this.$refs.grdLeft.loadData();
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
    onRowPrepared(e) {
      if (e.rowType == "data") {
        //e.rowElement.style.backgroundColor = e.data.COLOR_CD;
      }
    },
    onRowPreparedCtl(e) {
      if (e.rowType == "data") {
        if (e.data.MANDATORY_YN == "Y") {
          e.rowElement.style.fontWeight = "bold";
        }
      }
    },
    openAccountDialog(action) {
      if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
        return this.showNotification(
          "warning",
          this.$t("cannot_modify_this_slip"),
          "",
          5000
        );
      }
      this.action = action;
      this.$refs.accountDialog.dialogIsShow = true;
    },
    openPartnerDialog(type) {
      if (
        this.mstData.TR_STATUS != "1" &&
        this.mstData.TR_STATUS != "N" &&
        type != "search_supplier"
      ) {
        return this.showNotification(
          "warning",
          this.$t("cannot_modify_this_slip"),
          "",
          5000
        );
      }
      this.partnerDialogType = type;
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    getExchangeRate(p_ccy) {
      for (let i = 0; i < this.exchangeRateList.length; i++) {
        if (this.exchangeRateList[i].CCY == p_ccy) {
          return this.exchangeRateList[i].TTM_RATE;
        }
      }
    },
    mappingAccount(item) {
      if (this.action == "ap-account") {
        this.mstData.AC_NM = item.AC_CD + " - " + item.AC_NM;
        this.mstData.TAC_ABACCTCODE_PK = item.PK;
      } else {
        this.action = "";
        if (this.itemClickRow.column.dataField == "AC_CD") {
          this.$refs.grdItem.setCellValue(
            "AC_CD",
            item.AC_CD,
            this.itemClickRow.data.PK
          );
          this.$refs.grdItem.setCellValue(
            "AC_NM",
            item.AC_NM,
            this.itemClickRow.data.PK
          );
          this.$refs.grdItem.setCellValue(
            "TAC_ABACCTCODE_PK",
            item.PK,
            this.itemClickRow.data.PK
          );

          this.$refs.grdItem.setValueColumnIfNull("AC_CD", item.AC_CD);
          this.$refs.grdItem.setValueColumnIfNull("AC_NM", item.AC_NM);
          this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK", item.PK);
        } else if (this.itemClickRow.column.dataField == "VAT_AC_CD") {
          this.$refs.grdItem.setCellValue(
            "VAT_AC_CD",
            item.AC_CD,
            this.itemClickRow.data.PK
          );
          this.$refs.grdItem.setCellValue(
            "VAT_AC_NM",
            item.AC_NM,
            this.itemClickRow.data.PK
          );
          this.$refs.grdItem.setCellValue(
            "TAC_ABACCTCODE_PK_VAT",
            item.PK,
            this.itemClickRow.data.PK
          );

          this.$refs.grdItem.setValueColumnIfNull("VAT_AC_CD", item.AC_CD);
          this.$refs.grdItem.setValueColumnIfNull("VAT_AC_NM", item.AC_NM);
          this.$refs.grdItem.setValueColumnIfNull(
            "TAC_ABACCTCODE_PK_VAT",
            item.PK
          );
        }
      }
    },
    mappingPartner(item) {
      if (this.partnerDialogType == "supplier") {
        this.mstData.VENDOR_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.VENDOR_PK = item.PK;
        this.mstData.VENDOR_CD = item.PARTNER_ID;
        this.mstData.AP_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.AP_PK = item.PK;
        this.mstData.PAYTO_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.PAYTO_PK = item.PK;
        this.mstData.DELIVERY_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.DELIVERY_PK = item.PK;
      } else if (this.partnerDialogType == "ap") {
        this.mstData.AP_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.AP_PK = item.PK;
      } else if (this.partnerDialogType == "paidto") {
        this.mstData.PAYTO_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.PAYTO_PK = item.PK;
      } else if (this.partnerDialogType == "deli") {
        this.mstData.DELIVERY_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.mstData.DELIVERY_PK = item.PK;
      } else if (this.partnerDialogType == "search_supplier") {
        this.txtSearchSuplier = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.searchSuplierPK = item.PK;
      }
    },
    callBackPLCenter(item) {
      //console.log(this.itemClickRow);
      if (this.itemClickRow.column.dataField == "PL_CD") {
        this.$refs.grdItem.setCellValue(
          "PL_CD",
          item.CODE,
          this.itemClickRow.data.PK
        );
        this.$refs.grdItem.setCellValue(
          "PL_NM",
          item.NAME,
          this.itemClickRow.data.PK
        );
        this.$refs.grdItem.setCellValue(
          "TAC_ABPL_PK",
          item.PK,
          this.itemClickRow.data.PK
        );

        this.$refs.grdItem.setValueColumnIfNull("PL_CD", item.CODE);
        this.$refs.grdItem.setValueColumnIfNull("PL_NM", item.NAME);
        this.$refs.grdItem.setValueColumnIfNull("TAC_ABPL_PK", item.PK);
      }
    },
    callBackDynamicDialog(item) {
      if (this.selectedTab == "tabControl") {
        if (!this.multiSelectMode) {
          this.$refs.grdControl.setCellValue(
            "ITEM_NM",
            item.CODE,
            this.selectedRow.data.PK
          );
          this.$refs.grdControl.setCellValue(
            "ITEM_LNM",
            item.NAME,
            this.selectedRow.data.PK
          );
          this.$refs.grdControl.setCellValue(
            "TABLE_NM",
            item.TABLE_NM,
            this.selectedRow.data.PK
          );
          this.$refs.grdControl.setCellValue(
            "ITEM_TABLE_PK",
            item.PK,
            this.selectedRow.data.PK
          );
          this.$refs.grdControl.setCellValue(
            "TAC_ABITEM_PK",
            item.PK,
            this.selectedRow.data.PK
          );
        } else {
          //console.log(item);
          item.forEach((e) => {
            this.$refs.grdControl.addRowStruct({
              ITEM: "",
              ITEM_NM: e.CODE,
              ITEM_LNM: e.NAME,
              TABLE_NM: e.TABLE_NM,
              ITEM_TABLE_PK: e.PK,
              TAC_ABITEM_PK: e.PK,
              TAC_CRDA_PK: this.mstData.PK,
            });
          });
          this.$refs.grdControl.getDataGridViewControl().refresh();
        }
      } else if (this.selectedTab == "tabItem") {
        if (!this.multiSelectMode) {
          this.$refs.grdItem.setCellValue(
            "TAC_ABITEM_PK",
            item.PK,
            this.selectedRow.data.PK
          );
        } else {
          //console.log(item);
          item.forEach((e) => {
            this.$refs.grdItem.addRowStruct({
              ITEM_CODE: e.ITEM_CODE,
              ITEM_NAME: e.ITEM_NAME,
              ITEM_UOM: e.ITEM_UOM,
              TCO_ITEM_PK: e.PK,
              DESCRIPTION: this.mstData.DESCRIPTION,
              DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL,
              AC_CD: e.AC_CD,
              AC_NM: e.AC_NM,
              TAC_ABACCTCODE_PK: e.TAC_ABACCTCODE_PK,
              VAT_AC_CD: e.VAT_AC_CD,
              VAT_AC_NM: e.VAT_AC_NM,
              TAC_ABACCTCODE_PK_VAT: e.TAC_ABACCTCODE_PK_VAT,
              TAC_CRGOODSRTN_PK: this.mstData.PK,
              VAT_RATE: this.mstData.VAT_RATE,
            });
          });
        }
      }
    },
    async searchMaster(p_tac_bprvpv_pk) {
      const dso = {
        type: "control",
        selpro: "ac_sel_6050120_master",
        para: [p_tac_bprvpv_pk],
      };
      let row = await this._dsoCall(dso, "select", false);

      if (row) {
        this.mstData = { ...row };
        await this.$refs.grdControl.loadData([p_tac_bprvpv_pk]);
        await this.$refs.grdItem.loadData();
      }
    },
    async searchMasterSeq(p_tac_hgtrh_pk) {
      const dso = {
        type: "control",
        selpro: "ac_sel_6050120_master_seq",
        para: [p_tac_hgtrh_pk],
      };
      let row = await this._dsoCall(dso, "select", false);

      if (row) {
        this.mstData = { ...row };
        await this.$refs.grdControl.loadData();
        await this.$refs.grdItem.loadData();
      }
    },
    print() {},
    removeDeletedItem(deletedItemPK, arrayName) {
       /* if (deletedItemPK && arrayName) {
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
        }*/
        this.leftSearch();
      },
      onSearchD()
      {
        this.$refs.grdItem.loadData();
      }
  },
};
</script>
