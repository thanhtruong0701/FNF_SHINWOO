<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row dense>
      <v-col md="3" v-show="isShowLeft">
        <v-row dense>
          <v-col md="12">
            <BaseSelect
              :label="$t('organization')"
              v-model="itemDept"
              :lstData="lstDept"
              item-text="ORG_IDNM"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <BaseSelect
              :label="$t('item_group')"
              v-model="itemGrp"
              :lstData="lstGrp"
              item-text="GRP_CDNM"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <BaseInput
              :label="$t('item')"
              v-model="txtItem"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <BaseInput
              :label="$t('asset')"
              v-model="txtAsset"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="4">
            <div class="d-flex justify-center">
              <BaseButton
                :btn_text="$t('cost_center')"
                @onclick="onClick('cost_center')"
              />
            </div>
          </v-col>
          <v-col md="8">
            <BaseSelect
              :label="$t('cost_center')"
              v-model="itemCostCenter"
              :lstData="lstCostCenter"
              item-text="PL_CDNM"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <BaseSelect
              :label="$t('location')"
              v-model="itemLoc"
              :lstData="lstLoc"
              item-text="CODE_NM"
              item-value="CODE"
              :text_all="$t('all')"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="8">
            <BaseSelect
              :label="$t('status')"
              v-model="itemStatus"
              :lstData="lstStatus"
              item-text="CODE_NM"
              item-value="CODE"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="4">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                @onclick="onClick('search')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            ref="grdViewS"
            :setting="true"
            :multiselect="true"
            :height="limitHeightGrdS"
            :header="headerGrdS"
            selectionmode="singlerow"
            sel_procedure="LG_SEL_9525010_1_NOCACHE"
            :filter_paras="[
              this.itemDept,
              this.itemGrp,
              this.txtItem,
              this.txtAsset,
              this.itemCostCenter,
              this.itemLoc,
              this.itemStatus,
            ]"
            @cellClick="onClickRow"
          >
          </BaseGridView>
        </v-row>
      </v-col>
      <v-col md="colRight">
        <v-row dense>
          <v-col md="1">
            <BaseButton
              btn_type="icon"
              :icon_type="isShowLeft ? 'left' : 'right'"
              :btn_text="isShowLeft ? $t('collapse') : $t('expand')"
              @onclick="onShowLeft"
            />
          </v-col>
          <v-col md="1"> </v-col>
          <v-col md="3">
            <BaseInput
              :label="$t('current_qty')"
              v-model="txtCurrQty"
              number
              readonly
            />
          </v-col>
          <v-col md="1"> </v-col>
          <v-col md="3">
            <BaseInput :label="$t('copy_qty')" v-model="txtCopyQty" number />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="copy"
                :btn_text="$t('copy')"
                @onclick="onClick('copy')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="4"></v-col>
          <v-col md="3">
            <b>
              {{ this.txtStatus }}
            </b>
          </v-col>
          <v-col md="5">
            <div class="d-flex justify-center">
              <!-- <BaseButton
                icon_type="excel"
                :btn_text="$t('excel')"
                @onclick="onClick('excel')"
              /> -->
              <!-- <BaseButton
                icon_type="attach"
                :btn_text="$t('attach')"
                @onclick="onClick('attach_pic')"
              />
              <BaseButton
                icon_type="attach"
                :btn_text="$t('attach')"
                @onclick="onClick('attach_lst_file')"
              /> -->
              <BaseButton
                icon_type="new"
                :btn_text="$t('new')"
                @onclick="onClick('new')"
              />
              <BaseButton
                icon_type="delete"
                :btn_text="$t('delete')"
                @onclick="onClick('delete')"
              />
              <BaseButton
                icon_type="save"
                :btn_text="$t('save')"
                @onclick="onClick('save')"
              />
            </div>
          </v-col>
        </v-row>
        <hr />
        <v-row dense>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="add"
                :btn_text="$t('item')"
                @onclick="onClick('item')"
              />
            </div>
          </v-col>
          <v-col md="2">
            <BaseInput
              :label="$t('item_code')"
              v-model="txtItemCode"
              readonly
            />
          </v-col>
          <v-col md="3">
            <BaseInput
              :label="$t('item_name')"
              v-model="txtItemName"
              readonly
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('type')"
              v-model="itemType"
              :lstData="lstType"
              item-text="CODE_NM"
              item-value="CODE"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('label')"
              v-model="itemLabel"
              :lstData="lstLabel"
              item-text="CODE_NM"
              item-value="CODE"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="1">
            <b class="d-flex justify-center">
              {{ $t("asset") }}
            </b>
          </v-col>
          <v-col md="2">
            <BaseInput
              :label="$t('asset_code')"
              v-model="txtAssetCode"
              readonly
            />
          </v-col>
          <v-col md="3">
            <BaseInput
              :label="$t('asset_name')"
              v-model="txtAssetName"
              readonly
            />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('short_name')" v-model="txtShortName" />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('short_name_vi')" v-model="txtShortNameVI" />
          </v-col>
        </v-row>
        <v-row dense>
          <v-card :width="widthOfTabs" :max-width="widthOfTabs">
            <BaseTabs ref="tabs" @tabchanged="tabChanged">
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <!-- tab1 basic_info -->
              <BaseTab :name="$t('basic_info')">
                <v-container fluid class="pa-2">
                  <v-row dense>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('asset_amount')"
                        v-model="txtAssetAmt"
                        number="2"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('doc_amount')"
                        v-model="txtDocAmt"
                        number="2"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseSelect
                        :label="$t('ccy')"
                        v-model="itemCCY"
                        :lstData="lstCCY"
                        item-text="CODE_NM"
                        item-value="CODE"
                        disableSearch
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseSelect
                        :label="$t('uom')"
                        v-model="itemUom"
                        :lstData="lstUom"
                        item-text="CODE_NM"
                        item-value="CODE"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('ex_rate')"
                        v-model="txtExRate"
                        number
                      />
                    </v-col>
                  </v-row>
                  <v-row dense class="pb-2">
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="txtBuyDate"
                        :label="$t('buy_date')"
                      />
                    </v-col>
                    <v-col md="4">
                      <div class="d-flex justify-center">
                        <BaseDatePicker
                          v-model="txtUseDateFr"
                          :label="$t('use_date_from')"
                        />
                        <BaseDatePicker
                          v-model="txtUseDateTo"
                          :label="$t('use_date_to')"
                        />
                      </div>
                    </v-col>
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="txtProdDate"
                        :label="$t('prod_date')"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseCheckbox
                        :label="$t('extra_mng')"
                        true-value="Y"
                        false-value="N"
                        v-model="chkExtra"
                      />
                    </v-col>
                  </v-row>
                  <hr />
                  <v-row dense class="pt-2">
                    <v-col md="2">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('start_cost_center')"
                          @onclick="onClick('start_cost_center')"
                        />
                      </div>
                    </v-col>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('start_cost_center')"
                        v-model="itemStartCostCenter"
                        :lstData="lstStartCostCenter"
                        item-text="PL_CDNM"
                        item-value="PK"
                        :text_all="$t('all')"
                      />
                    </v-col>
                    <v-col md="6">
                      <BaseSelect
                        :label="$t('location')"
                        v-model="itemLoc2"
                        :lstData="lstLoc2"
                        item-text="CODE_NM"
                        item-value="CODE"
                        :text_all="$t('all')"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense class="pb-2">
                    <v-col md="2">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('start_organization')"
                          @onclick="onClick('start_organization')"
                        />
                      </div>
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('dept_code')"
                        v-model="txtDeptCode"
                        readonly
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('dept_name')"
                        v-model="txtDeptName"
                        readonly
                      />
                    </v-col>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('changer')"
                          @onclick="onClick('changer')"
                        />
                      </div>
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('changer_code')"
                        v-model="txtChargerCode"
                        readonly
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseInput
                        :label="$t('changer_name')"
                        v-model="txtChargerName"
                        readonly
                      />
                    </v-col>
                  </v-row>
                  <hr />
                  <v-row dense class="pt-2">
                    <v-col md="6">
                      <BaseSelect
                        :label="$t('cur_cost_center')"
                        v-model="itemCurCostCenter"
                        :lstData="lstCurCostCenter"
                        item-text="PL_CDNM"
                        item-value="PK"
                        :text_all="$t('all')"
                      />
                    </v-col>
                    <v-col md="6">
                      <BaseSelect
                        :label="$t('location')"
                        v-model="itemLoc3"
                        :lstData="lstLoc3"
                        item-text="CODE_NM"
                        item-value="CODE"
                        :text_all="$t('all')"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('dept_code')"
                        v-model="txtDeptCode2"
                        readonly
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('dept_name')"
                        v-model="txtDeptName2"
                        readonly
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('changer_code')"
                        v-model="txtChargerCode2"
                        readonly
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('changer_name')"
                        v-model="txtChargerName2"
                        readonly
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <!-- textaria -->
                    <v-col md="12">
                      <BaseTextarea
                        outlined
                        v-model="txtDescription"
                        :label="$t('description')"
                        rows="3"
                        no-resize
                      ></BaseTextarea>
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="2"></v-col>
                    <v-col md="2">0 record(s)!</v-col>
                    <v-col md="2"></v-col>
                    <v-col md="6">
                      <div class="d-flex justify-center">
                        <BaseButton
                          icon_type="parts"
                          :btn_text="$t('parts')"
                          @onclick="onClick('addGrdBI')"
                        />
                        <BaseButton
                          icon_type="delete"
                          :btn_text="$t('delete')"
                          @onclick="onClick('deleteGrdBI')"
                        />
                        <BaseButton
                          icon_type="undelete"
                          :btn_text="$t('undelete')"
                          @onclick="onClick('undeleteGrdBI')"
                        />
                        <BaseButton
                          icon_type="save"
                          :btn_text="$t('save')"
                          @onclick="onClick('saveGrdBI')"
                        />
                      </div>
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <!-- grd basic info -->
                    <BaseGridView
                      column-resizing-mode="widget"
                      ref="grdBI"
                      :setting="true"
                      :multiselect="true"
                      :height="limitHeightGrdViewBI"
                      :header="headerGrdViewBI"
                      sel_procedure="LG_SEL_9525010_3_NOCACHE"
                      :filter_paras="[this.txtAssetPK]"
                      upd_procedure="LG_UPD_9525010_3"
                      :update_paras="paraUpdGrdBI"
                      :autoresize="false"
                    >
                    </BaseGridView>
                  </v-row>
                </v-container>
              </BaseTab>

              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <!-- tab02 other_info -->
              <BaseTab :name="$t('other_info')">
                <v-container fluid class="pa-2">
                  <v-row dense>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('acc_slip_no')"
                        v-model="txtAccSlipNo"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="txtAccSlipNoDate"
                        :label="$t('acc_slip_no_date')"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseSelect
                        :label="$t('po_type')"
                        v-model="itemPOType"
                        :lstData="lstPOType"
                        item-text="CODE_NM"
                        item-value="CODE"
                        disableSearch
                      />
                    </v-col>
                    <v-col md="3"> </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="4">
                      <BaseInput :label="$t('declare_no')" v-model="txtDocNo" />
                    </v-col>
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="txtDocNoDate"
                        :label="$t('declare_no_date')"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseCheckbox
                        :label="$t('pms')"
                        true-value="Y"
                        false-value="N"
                        v-model="chkPMS"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseCheckbox
                        :label="$t('depr')"
                        true-value="Y"
                        false-value="N"
                        v-model="chkDeprSD"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('invoice_no')"
                        v-model="txtInvoiceNo"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="txtInvoiceNoDate"
                        :label="$t('invoice_no_date')"
                      />
                    </v-col>
                    <v-col md="6"> </v-col>
                  </v-row>
                  <hr />
                  <v-row dense>
                    <v-col md="4">
                      <BaseDatePicker
                        v-model="txtDeprDate"
                        :label="$t('depreciation_date')"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('method')"
                        v-model="itemDeprMethod"
                        :lstData="lstDeprMethod"
                        item-text="CODE_NM"
                        item-value="CODE"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('life_months')"
                        v-model="txtLifeMonths"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('begin_depre_accum')"
                        v-model="txtBeginAmt"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('begin_depre_month')"
                        v-model="txtBeginMonths"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseDatePicker
                        v-model="txtStartDate"
                        :label="$t('start_date')"
                      />
                    </v-col>
                  </v-row>
                  <hr />
                  <v-row dense>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('exp_acc_1')"
                          @onclick="onClickEXP('01')"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('exp_acc_1')"
                        v-model="txtExpACC01NAME"
                        readonly
                      />
                    </v-col>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('exp_acc_2')"
                          @onclick="onClickEXP('02')"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('exp_acc_2')"
                        v-model="txtExpACC02NAME"
                        readonly
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('exp_acc_3')"
                          @onclick="onClickEXP('03')"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('exp_acc_3')"
                        v-model="txtExpACC03NAME"
                        readonly
                      />
                    </v-col>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('exp_acc_4')"
                          @onclick="onClickEXP('04')"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('exp_acc_4')"
                        v-model="txtExpACC04NAME"
                        readonly
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('exp_acc_5')"
                          @onclick="onClickEXP('05')"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('exp_acc_5')"
                        v-model="txtExpACC05NAME"
                        readonly
                      />
                    </v-col>
                    <v-col md="6"> </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('ass_acc_1')"
                          @onclick="onClickASS()"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('ass_acc_1')"
                        v-model="txtAssACC01NAME"
                        readonly
                      />
                    </v-col>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('depr_acc_1')"
                          @onclick="onClickDEP()"
                        />
                      </div>
                    </v-col>
                    <v-col md="5">
                      <BaseInput
                        :label="$t('depr_acc_1')"
                        v-model="txtDeprACC01NAME"
                        readonly
                      />
                    </v-col>
                  </v-row>
                  <hr />
                  <v-row dense>
                    <v-col md="6">
                      <BaseInput :label="$t('f_name_1')" v-model="txtFN01" />
                    </v-col>
                    <v-col md="6">
                      <BaseInput :label="$t('f_name_2')" v-model="txtFN02" />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="1">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('supplier')"
                          @onclick="onClick('supplier')"
                        />
                      </div>
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('supplier_code')"
                        v-model="txtSupplierCode"
                        readonly
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseInput
                        :label="$t('supplier_name')"
                        v-model="txtSupplierName"
                        readonly
                      />
                    </v-col>
                    <v-col md="2">
                      <div class="d-flex justify-center">
                        <BaseButton
                          :btn_text="$t('warranty_partner')"
                          @onclick="onClick('warranty_partner')"
                        />
                      </div>
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('warranty_partner_code')"
                        v-model="txtWarrantyPartnerCode"
                        readonly
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('warranty_partner_name')"
                        v-model="txtWarrantyPartnerName"
                        readonly
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="6">
                      <BaseInput :label="$t('brand')" v-model="txtBrand" />
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker
                        v-model="txtWarrDateFr"
                        :label="$t('warr_date_fr')"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker
                        v-model="txtWarrDateTo"
                        :label="$t('warr_date_to')"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="6">
                      <BaseInput :label="$t('model')" v-model="txtModel" />
                    </v-col>
                    <v-col md="6">
                      <BaseDatePicker
                        v-model="txtCheckingDate"
                        :label="$t('checking_date')"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="6">
                      <BaseInput
                        :label="$t('serial_number')"
                        v-model="txtSerialNumber"
                      />
                    </v-col>
                    <v-col md="6">
                      <BaseSelect
                        :label="$t('category')"
                        v-model="itemAssetCategory"
                        :lstData="lstAssetCategory"
                        item-text="NAME"
                        item-value="CODE"
                      />
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="12">
                      <BaseTextarea
                        outlined
                        v-model="txtDescriptionTab2"
                        :label="$t('remark')"
                        rows="3"
                        no-resize
                      ></BaseTextarea>
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col md="6">
                      <BaseInput :label="$t('degree')" v-model="txtDegree" />
                    </v-col>
                    <v-col md="6">
                      <BaseInput
                        :label="$t('manage_no')"
                        v-model="txtManageNo"
                      />
                    </v-col>
                  </v-row>
                </v-container>
              </BaseTab>

              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <!-- tab3 maintance_shedule -->
              <BaseTab :name="$t('maintance_shedule')">
                <v-container fluid class="pa-2">
                  <v-row dense>
                    <v-col md="8"></v-col>
                    <v-col md="3">
                      <div class="d-flex justify-center">
                        <BaseButton
                          icon_type="add"
                          :btn_text="$t('add')"
                          @onclick="onClick('addMS')"
                        />
                        <BaseButton
                          icon_type="save"
                          :btn_text="$t('save')"
                          @onclick="onClick('saveMS')"
                        />
                        <BaseButton
                          icon_type="delete"
                          :btn_text="$t('delete')"
                          @onclick="onClick('deleteMS')"
                        />
                        <BaseButton
                          icon_type="undelete"
                          :btn_text="$t('undelete')"
                          @onclick="onClick('unDeleteMS')"
                        />
                      </div>
                    </v-col>
                    <v-col md="1"></v-col>
                  </v-row>
                  <v-row dense>
                    <BaseGridView
                      column-resizing-mode="widget"
                      ref="grdMS"
                      :setting="true"
                      :height="limitHeightGrdMS"
                      :header="headerGrdMS"
                      sel_procedure="LG_SEL_9525010_4_NOCACHE"
                      :filter_paras="[this.txtAssetPK]"
                      upd_procedure="LG_UPD_9525010_4"
                      :update_paras="paraUpdGrdMS"
                    >
                    </BaseGridView>
                  </v-row>
                </v-container>
              </BaseTab>

              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <!-- tab4 mapping -->
              <BaseTab :name="$t('mapping')">
                <v-container fluid class="pa-2">
                  <v-row dense>
                    <v-col md="8"></v-col>
                    <v-col md="3">
                      <div class="d-flex justify-center">
                        <BaseButton
                          icon_type="add"
                          :btn_text="$t('add')"
                          @onclick="onClick('addMP')"
                        />
                        <BaseButton
                          icon_type="save"
                          :btn_text="$t('save')"
                          @onclick="onClick('saveMP')"
                        />
                        <BaseButton
                          icon_type="delete"
                          :btn_text="$t('delete')"
                          @onclick="onClick('deleteMP')"
                        />
                        <BaseButton
                          icon_type="undelete"
                          :btn_text="$t('undelete')"
                          @onclick="onClick('unDeleteMP')"
                        />
                      </div>
                    </v-col>
                    <v-col md="1"></v-col>
                  </v-row>
                  <v-row dense>
                    <BaseGridView
                      column-resizing-mode="widget"
                      ref="grdMP"
                      :setting="true"
                      :height="limitHeightGrdMP"
                      :header="headerGrdMP"
                      sel_procedure="LG_SEL_9525010_5_NOCACHE"
                      :filter_paras="[this.txtAssetPK]"
                      @cellDblClick="onDblClickCellgrdMP"
                      upd_procedure="LG_UPD_9525010_5"
                      :update_paras="paraUpdGrdMP"
                    >
                    </BaseGridView>
                  </v-row>
                </v-container>
              </BaseTab>

              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <!-- tab5 depreciation_history -->
              <BaseTab :name="$t('depreciation_history')">
                <v-container fluid class="pa-2">
                  <v-row dense>
                    <BaseGridView
                      column-resizing-mode="widget"
                      ref="grdDH"
                      :setting="true"
                      :height="limitHeightgrdDH"
                      :header="headerGrdDH"
                      sel_procedure="LG_SEL_9525010_6_NOCACHE"
                      :filter_paras="[this.txtAssetPK]"
                    >
                    </BaseGridView>
                  </v-row>
                </v-container>
              </BaseTab>
            </BaseTabs>
          </v-card>
        </v-row>
      </v-col>
    </v-row>

    <!-- popup -->
    <dialogCostCenter
      ref="dialogCostCenter"
      @callBackData="receiveDataFromDialogCostCenter"
    >
    </dialogCostCenter>
    <dialogConfirm
      ref="dialogConfirm"
      @onConfirm="onClick('agree_confirm_copy')"
    >
    </dialogConfirm>
    <dialogConfirm
      ref="dialogConfirmDelete"
      @onConfirm="onClick('agree_confirm_delete')"
    >
    </dialogConfirm>
    <dialogConfirm
      ref="dialogConfirmSave"
      @onConfirm="onClick('agree_confirm_save')"
    >
    </dialogConfirm>
    <dialogStartOrganization
      ref="dialogStartOrganization"
      @callBackData="receiveDataFromDialogStartOrganzation"
    >
    </dialogStartOrganization>
    <dialogChanger
      ref="dialogChanger"
      @callBackData="receiveDataFromDialogChanger"
    >
    </dialogChanger>
    <dialogItem ref="dialogItem" @callBackData="receiveDataFromDialogItem">
    </dialogItem>
    <dialogProcessEntry
      ref="dialogProcessEntry"
      @callBackData="receiveDataFromDialogProcessEntry"
    >
    </dialogProcessEntry>
    <dialogOneItem
      ref="dialogOneItem"
      @callBackData="receiveDataFromDialogOneItem"
    >
    </dialogOneItem>
    <dialogAssetImage
      ref="dialogAssetImage"
      @callBackData="receiveDataFromDialogAssetImage"
    >
    </dialogAssetImage>
    <dialogGetParts
      ref="dialogGetParts"
      @callBackData="receiveDataFromDialogGetParts"
    >
    </dialogGetParts>
  </v-container>
</template>

<script>
import dialogConfirm from "@/components/dialog/ConfirmDialog";
import dialogCostCenter from "@/pages/95/25/9525010_POPUP_1";
import dialogStartOrganization from "@/pages/95/25/9525010_POPUP_2";
import dialogChanger from "@/pages/95/25/9525010_POPUP_3";
import dialogItem from "@/pages/95/25/9525010_POPUP_4";
import dialogProcessEntry from "@/pages/95/25/9525010_POPUP_5";
import dialogOneItem from "@/pages/95/25/9525010_POPUP_6";
import dialogAssetImage from "@/pages/95/25/9525010_POPUP_7";
import dialogGetParts from "@/pages/95/25/9525010_POPUP_8";

export default {
  // form tham khảo 4025000, 5070010, 8040070, 8050050
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogCostCenter,
    dialogConfirm,
    dialogStartOrganization,
    dialogChanger,
    dialogItem,
    dialogProcessEntry,
    dialogOneItem,
    dialogAssetImage,
    dialogGetParts,
  },

  data: () => ({
    itemDept: "",
    lstDept: [],
    itemGrp: "",
    lstGrp: [],
    txtItem: "",
    txtAsset: "",
    itemCostCenter: "",
    lstCostCenter: [],
    itemLoc: "",
    lstLoc: [],
    itemStatus: "",
    lstStatus: [],
    headerGrdS: [],
    isShowLeft: true,
    colRight: 9,
    checkDuplicateClickCell: 0,
    pUpd: 0,
    txtAssetPK: 0,
    txtTLGMaAssetTypePK: 0,
    txtTLGMaAssetGrpPK: 0,
    txtCurrQty: 0,
    txtCopyQty: 0,
    txtStatus: "",
    txtItemCode: "",
    txtItemName: "",
    txtItemPK: 0,
    itemType: "",
    lstType: [],
    itemLabel: "",
    lstLabel: [
      {
        CODE: "Y",
        CODE_NM: "Yes",
      },
      {
        CODE: "N",
        CODE_NM: "No",
      },
    ],
    txtAssetCode: "",
    txtAssetName: "",
    txtShortName: "",
    txtShortNameVI: "",
    txtAssetAmt: 0,
    txtDocAmt: 0,
    itemCCY: "",
    lstCCY: [],
    txtExRate: "",
    txtBuyDate: "",
    txtUseDateFr: "",
    txtUseDateTo: "",
    txtProdDate: "",
    chkExtra: "Y",
    itemUom: "",
    lstUom: [],
    itemStartCostCenter: "",
    lstStartCostCenter: [],
    itemLoc2: "",
    lstLoc2: [],
    checkChooseCostCenter: 0,
    widthOfTabs: 1200,
    txtDeptPK: 0,
    txtDeptCode: "",
    txtDeptName: "",
    txtChargerPK: 0,
    txtChargerCode: "",
    txtChargerName: "",
    itemCurCostCenter: "",
    lstCurCostCenter: [],
    itemLoc3: "",
    lstLoc3: [],
    txtDescription: "",
    headerGrdViewBI: [],
    txtDeptPK2: 0,
    txtDeptCode2: "",
    txtDeptName2: "",
    txtChargerPK2: 0,
    txtChargerCode2: "",
    txtChargerName2: "",
    paraUpdGrdBI: [
      "PK",
      "SEQ",
      "TLG_MA_ASSET_PK",
      "PART_CODE",
      "PART_NAME",
      "UOM",
      "PART_NAME_1",
      "PART_NAME_2",
      "QTY",
      "TR_AMOUNT",
      "TR_CCY",
      "EX_RATE",
      "ITEM_AMOUNT",
      "DESCRIPTION",
      "ATT01",
      "PARENT_PK",
    ],
    // let for tab2
    txtAccSlipNo: "",
    txtAccSlipNoDate: "",
    itemPOType: "",
    lstPOType: [],
    txtDocNo: "",
    txtDocNoDate: "",
    chkPMS: "N",
    chkDeprSD: "N",
    txtInvoiceNo: "",
    txtInvoiceNoDate: "",
    txtDeprDate: "",
    itemDeprMethod: "",
    lstDeprMethod: [
      {
        CODE: "1",
        CODE_NM: "Straight Line(Month)",
      },
      {
        CODE: "2",
        CODE_NM: "Straight Line(Day)",
      },
    ],
    txtLifeMonths: 0,
    txtBeginAmt: 0,
    txtBeginMonths: 0,
    txtStartDate: "",
    txtExpACC01CODE: "",
    txtExpACC01NAME: "",
    txtExpACC02CODE: "",
    txtExpACC02NAME: "",
    txtExpACC03CODE: "",
    txtExpACC03NAME: "",
    txtExpACC04CODE: "",
    txtExpACC04NAME: "",
    txtExpACC05CODE: "",
    txtExpACC05NAME: "",
    txtAssACC01CODE: "",
    txtAssACC01NAME: "",
    txtDeprACC01CODE: "",
    txtDeprACC01NAME: "",
    txtFN01: "",
    txtFN02: "",
    txtSupplierPK: 0,
    txtSupplierCode: "",
    txtSupplierName: "",
    txtWarrantyPartnerPK: 0,
    txtWarrantyPartnerCode: "",
    txtWarrantyPartnerName: "",
    txtBrand: "",
    txtWarrDateFr: "",
    txtWarrDateTo: "",
    txtModel: "",
    txtCheckingDate: "",
    txtSerialNumber: "",
    itemAssetCategory: "",
    lstAssetCategory: [
      {
        CODE: "10",
        NAME: "100% NEW",
      },
      {
        CODE: "20",
        NAME: "SECOND HAND",
      },
    ],
    txtDescriptionTab2: "",
    txtDegree: "",
    txtManageNo: "",
    //let for tab3
    headerGrdMS: [],
    paraUpdGrdMS: [
      "TLG_MA_ASSET_PK",
      "TLG_MA_PROCESS_PK",
      "MA_LAST_DATE",
      "MA_NEXT_DATE",
      "USE_YN",
      "MA_TYPE",
      "MA_VALUE",
    ],
    itemTypeMS: "",
    lstTypeMS: [],
    tabIndex: 0, // bien check index tab de lay du lieu cho luoi
    // let for tab4
    headerGrdMP: [],
    paraUpdGrdMP: ["PK", "TLG_MA_ASSET_PK", "VOUCHER_NO", "AUTO_YN", "REMARK"],
    rowSelPK: 0,
    // let for tab5
    headerGrdDH: [],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    isShowLeft(val) {
      if (val) {
        this.colRight = 9;
        this.widthOfTabs = 1200;
      } else {
        this.colRight = 12;
        this.widthOfTabs = 1600;
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.45;
      } else {
        return this.windowHeight * 0.63;
      }
    },
    limitHeightGrdViewBI() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.18;
      } else {
        return this.windowHeight * 0.255;
      }
    },
    limitHeightGrdMS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.25;
      } else {
        return this.windowHeight * 0.625;
      }
    },
    limitHeightGrdMP() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.25;
      } else {
        return this.windowHeight * 0.625;
      }
    },
    limitHeightgrdDH() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.25;
      } else {
        return this.windowHeight * 0.6615;
      }
    },
  },

  methods: {
    receiveDataFromDialogGetParts(data) {
      data.forEach((ee1) => {
        const randPK = Math.random() * 1000000;
        this.$refs.grdBI.addRowStruct({
          PK: randPK,
          SEQ: this.$refs.grdBI.getDataSource().length + 1,
          TLG_MA_ASSET_PK: ee1.PK,
          PART_CODE: ee1.ITEM_CODE,
          PART_NAME: ee1.ITEM_NAME,
          UOM: ee1.UOM,
          PART_NAME_1: "",
          PART_NAME_2: "",
          QTY: "",
          TR_AMOUNT: "",
          TR_CCY: "",
          EX_RATE: "",
          ITEM_AMOUNT: "",
          DESCRIPTION: "",
          ATT01: "",
          PARENT_PK: this.txtAssetPK,
        });
      });
    },
    receiveDataFromDialogAssetImage(data) {},
    receiveDataFromDialogOneItem(data) {
      if (data.length > 0) {
        const row = data[0];
        this.$refs.grdMP.setCellValue(
          "VOUCHER_NO",
          row.TranNum,
          this.rowSelPK,
          "PK"
        );
        // this.$refs.grdMP.setCellValue("MONTH", row.Month, this.rowSelPK, "PK");
      }
    },
    receiveDataFromDialogProcessEntry(data) {
      let year = "",
        month = "",
        day = "";
      year = new Date().getFullYear().toString();
      month = (new Date().getMonth() + 1).toString();
      if (month.length == 1) {
        month = "0" + month;
      }
      day = new Date().getDate().toString();
      if (day.length == 1) {
        day = "0" + day;
      }
      this.$refs.grdMS.addRowStruct({
        PK: 0,
        TLG_MA_ASSET_PK: this.txtAssetPK,
        TLG_MA_PROCESS_PK: data[0].PK,
        PROCESS_ID: data[0].PROCESS_ID,
        PROCESS_NAME: data[0].PROCESS_NAME,
        MA_LAST_DATE: year + month + day,
        MA_NEXT_DATE: "",
        USE_YN: "Y",
        MA_TYPE: data[0].PROCESS_TYPE,
        MA_VALUE: 1,
      });
    },
    onDblClickCellgrdMP(row) {
      if (row.column.datafield == "VOUCHER_NO") {
        this.$refs.dialogOneItem.dialogIsShow = true;
      }
    },
    tabChanged(val) {
      this.tabIndex = val;
      switch (val) {
        case 0:
          this.$refs.grdBI.loadData();
          break;
        case 1:
          break;
        case 2:
          if (this.txtAssetPK != 0) {
            this.$refs.grdMS.loadData();
          }

          break;
        case 3:
          if (this.txtAssetPK != 0) {
            this.$refs.grdMP.loadData();
          }
          break;
        case 4:
          break;
      }
    },
    onClickDEP() {},
    onClickASS() {},
    onClickEXP(code) {
      switch (code) {
        case "01":
          break;
        case "02":
          break;
        case "03":
          break;
        case "04":
          break;
        case "05":
          break;
      }
    },

    receiveDataFromDialogItem(data) {
      if (data.length > 0) {
        const row = data[0];
        this.txtItemPK = row.PK;
        this.txtItemCode = row.ITEM_CODE;
        this.txtItemName = row.ITEM_NAME;
      }
    },
    receiveDataFromDialogChanger(data) {
      if (data.length > 0) {
        const row = data[0];
        this.txtChargerPK = row.PK;
        this.txtChargerCode = row.EMP_ID;
        this.txtChargerName = row.FULL_NAME;
      }
    },
    receiveDataFromDialogStartOrganzation(data) {
      if (data.length > 0) {
        const row = data[0];
        this.txtDeptCode = row.DEPT_ID;
        this.txtDeptName = row.DEPT_NAME;
        this.txtDeptPK = row.PK;
      }
    },
    async onClickRow(row) {
      if (row.data.PK != this.checkDuplicateClickCell) {
        this.pUpd = 0;
        this.txtAssetPK = row.data.PK;
        this.checkDuplicateClickCell = row.data.PK;
        const dsoDetail = {
          type: "list",
          selpro: "LG_SEL_9525010_2_NOCACHE",
          para: [this.txtAssetPK],
        };
        const resDetail = await this._dsoCall(dsoDetail, "select", false);
        if (resDetail.length > 0) {
          const obj = resDetail[0];
          this.txtCurrQty = obj.MA_QTY;
          this.txtStatus = obj.STATUS;
          this.txtItemPK = obj.TLG_IT_ITEM_PK;
          this.txtItemCode = obj.ITEM_CODE;
          this.txtItemName = obj.ITEM_NAME;
          this.itemType = obj.ASSET_TYPE;
          this.itemLabel = obj.LABEL_YN;
          this.txtAssetPK = obj.ASSET_PK;
          this.txtAssetCode = obj.ASSET_CODE;
          this.txtAssetName = obj.ASSET_NAME;
          this.txtShortName = obj.ASSET_NAME_SHORT;
          this.txtShortNameVI = obj.ASSET_NAME_SHORT_VI;
          this.txtAssetAmt = obj.ASSET_AMOUNT;
          this.txtDocAmt = obj.DOC_AMOUNT;
          this.itemCCY = obj.CCY;
          this.txtExRate = obj.EX_RATE;
          this.txtBuyDate = obj.BUY_DATE;
          this.txtUseDateFr = obj.START_DATE;
          this.txtUseDateTo = obj.END_DATE;
          this.txtProdDate = obj.PROD_DATE;
          this.chkExtra = obj.EXTRA_MNG;
          this.itemUom = obj.UOM;
          this.itemStartCostCenter = obj.INNIT_TAC_ABPL_PK;
          this.itemLoc2 = obj.INNIT_LOCATION_CODE;
          this.txtDeptPK = obj.INNIT_TCO_ORG_PK;
          this.txtDeptCode = obj.DEPT_ID1;
          this.txtDeptName = obj.DEPT_NAME1;
          this.txtChargerPK = obj.INNIT_CHARGER_PK;
          this.txtChargerCode = obj.INNIT_CHARGER_ID;
          this.txtChargerName = obj.INNIT_CHARGER_NAME;
          this.itemCurCostCenter = obj.TAC_ABPL_PK;
          this.itemLoc3 = obj.LOCATION_CODE;
          this.txtDeptPK2 = obj.TLG_PO_DEPT_PK;
          this.txtDeptCode2 = obj.DEPT_ID;
          this.txtDeptName2 = obj.DEPT_NAME;
          this.txtChargerPK2 = obj.CHARGER_PK;
          this.txtChargerCode2 = obj.CHARGER_ID;
          this.txtChargerName2 = obj.CHARGER_NAME;
          this.txtDescription = obj.ASSET_DES;
          this.txtAccSlipNo = obj.ACC_SLIP_NO;
          this.txtAccSlipNoDate = obj.ACC_SLIP_DATE;
          this.itemPOType = obj.PO_TYPE;
          this.txtDocNo = obj.DOC_NO;
          this.txtDocNoDate = obj.DOC_DATE;
          this.chkPMS = obj.PMS_YN;
          this.chkDeprSD = obj.DEPR_SD_YN;
          this.txtInvoiceNo = obj.INVOICE_NO;
          this.txtInvoiceNoDate = obj.INVOICE_DATE;
          this.txtDeprDate = obj.DEPR_DT;
          this.itemDeprMethod = obj.DEPR_METHOD;
          this.txtLifeMonths = obj.LIFE_MONTHS;
          this.txtBeginAmt = obj.BEGIN_DEPR_AMT;
          this.txtBeginMonths = obj.BEGIN_DEPR_MONTHS;
          this.txtStartDate = obj.DEPR_SYS_DT;
          this.txtExpACC01CODE = obj.EXPENSE_ACC_CODE;
          this.txtExpACC01NAME = obj.EXP_AC_CDNM;
          this.txtExpACC02CODE = obj.NODATA1;
          this.txtExpACC02NAME = obj.NODATA2;
          this.txtExpACC03CODE = obj.NODATA3;
          this.txtExpACC03NAME = obj.NODATA4;
          this.txtExpACC04CODE = obj.NODATA5;
          this.txtExpACC04NAME = obj.NODATA6;
          this.txtExpACC05CODE = obj.NODATA7;
          this.txtExpACC05NAME = obj.NODATA8;
          this.txtAssACC01CODE = obj.ASSET_ACC_CODE;
          this.txtAssACC01NAME = obj.ASSET_AC_CDNM;
          this.txtDeprACC01CODE = obj.DEPR_ACC_CODE;
          this.txtDeprACC01NAME = obj.DEPR_AC_CDNM;
          this.txtFN01 = obj.F_NAME_01;
          this.txtFN02 = obj.F_NAME_02;
          this.txtSupplierCode = obj.SUPPLIER_ID;
          this.txtSupplierName = obj.SUPPLIER_NAME;
          this.txtWarrantyPartnerCode = obj.PARTNER_ID;
          this.txtWarrantyPartnerName = obj.PARTNER_NAME;
          this.txtBrand = obj.BRAND;
          this.txtWarrDateFr = obj.WARRANTY_FR_DT;
          this.txtWarrDateTo = obj.WARRANTY_TO_DT;
          this.txtModel = obj.ASSET_MODEL;
          this.txtCheckingDate = obj.ASSET_CHECKING_DATE;
          this.txtSerialNumber = obj.ASSET_SERIAL_NUMBER;
          this.itemAssetCategory = obj.ASSET_CATEGORY;
          this.txtDescriptionTab2 = obj.DESCRIPTION;
          this.txtDegree = obj.DEGREE;
          this.txtManageNo = obj.MANAGE_NO;
          //
          this.txtSupplierPK = obj.SUPPLIER_PK;
          this.txtWarrantyPartnerPK = obj.PARTNER_PK;
          this.txtTLGMaAssetTypePK = obj.TLG_MA_ASSET_TYPE_PK;
          this.txtTLGMaAssetGrpPK = obj.TLG_MA_ASSET_GROUP_PK;

          switch (this.tabIndex) {
            case 0:
              this.$refs.grdBI.loadData();
              break;
            case 1:
              break;
            case 2:
              if (this.txtAssetPK != 0) {
                this.$refs.grdMS.loadData();
              }
              break;
            case 3:
              if (this.txtAssetPK != 0) {
                this.$refs.grdMP.loadData();
              }
              break;
            case 4:
              if (this.txtAssetPK != 0) {
                this.$refs.grdDH.loadData();
              }
              break;
          }
        }
      }
    },
    onShowLeft() {
      this.isShowLeft = !this.isShowLeft;
    },
    receiveDataFromDialogCostCenter(data) {
      if (data.length > 0) {
        const row = data[0];
        if (this.checkChooseCostCenter == 1) {
          this.itemStartCostCenter = row.PK;
        } else {
          this.itemCostCenter = row.PK;
        }
        this.checkChooseCostCenter = 0;
      }
    },
    async onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdViewS.loadData();
          break;
        case "cost_center":
          this.$refs.dialogCostCenter.dialogIsShow = true;
          break;
        case "copy":
          if (this.txtAssetPK != 0) {
            this.$refs.dialogConfirm.showConfirm(
              this.$t("do_you_want_to_copy_this_asset?")
            );
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_one_asset_to_copy")
            );
          }
          break;
        case "agree_confirm_copy":
          const dsoCpy = {
            type: "process",
            updpro: "LG_PRO_9525010_1",
            para: [this.txtAssetPK, this.user.EMPLOYEE_PK, this.txtCopyQty],
          };
          const resCpy = await this._dsoCall(dsoCpy, "process", false);
          if (resCpy.length > 0) {
            this.showNotification("success", resCpy[0].RTN);
          }
          break;
        case "excel":
          // xu ly excel
          break;
        case "attach_pic":
          // attach_pic
          if (this.txtAssetPK != 0) {
            this.$refs.dialogAssetImage.dialogIsShow = true;
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_one_asset_to_attach_pic")
            );
          }

          break;
        case "attach_lst_file":
          // attach_lst_file
          if (this.txtAssetPK != 0) {
            this.$refs.dialogAssetImage.dialogIsShow = true;
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_one_asset_to_attach_lst_file")
            );
          }
          break;
        case "new":
          // new master asset
          this.txtCurrQty = 0;
          this.txtCopyQty = 0;
          this.txtStatus = "";
          this.txtItemPK = 0;
          this.txtItemCode = "";
          this.txtItemName = "";
          this.itemType = "";
          this.itemLabel = "Y";
          this.txtAssetPK = 0;
          this.txtAssetCode = "<<Auto Code>>";
          this.txtAssetName = "";
          this.txtAssetAmt = 0;
          this.txtDocAmt = 0;
          this.itemCCY = "";
          this.itemUom = "";
          this.txtExRate = "";
          this.txtBuyDate = "";
          this.txtUseDateFr = "";
          this.txtUseDateTo = "";
          this.txtProdDate = "";
          this.chkExtra = "N";
          this.itemStartCostCenter = "";
          this.itemLoc2 = "";
          this.txtDeptPK = "";
          this.txtDeptCode = "";
          this.txtDeptName = "";
          this.txtChargerPK = "";
          this.txtChargerCode = "";
          this.txtChargerName = "";
          this.itemCurCostCenter = "";
          this.itemLoc3 = "";
          this.txtDeptPK2 = "";
          this.txtDeptCode2 = "";
          this.txtDeptName2 = "";
          this.txtChargerPK2 = "";
          this.txtChargerCode2 = "";
          this.txtChargerName2 = "";
          this.txtDescription = "";
          this.$refs.grdBI.Clear();
          this.chkDeprSD = "Y";
          break;
        case "delete":
          // delete master
          if (this.txtAssetPK != 0) {
            this.$refs.dialogConfirmDelete.showConfirm(
              this.$t("do_you_want_to_delete_this_asset?")
            );
          }
          break;
        case "agree_confirm_delete":
          // delete master
          const dsoDel = {
            type: "process",
            updpro: "LG_UPD_9525010_2",
            para: [
              "d",
              this.txtAssetPK,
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
          };
          const resDel = await this._dsoCall(dsoDel, "process", false);
          break;
        case "save":
          // save  master
          if (this.txtAssetPK != 0) {
            this.$refs.dialogConfirmSave.showConfirm(
              this.$t("do_you_want_to_save?")
            );
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_one_asset_to_save")
            );
          }
          break;
        case "agree_confirm_save":
          const dsoSaveD = {
            type: "control",
            selpro: "LG_SEL_9525010_2_NOCACHE",
            para: [this.txtAssetPK],
            updpro: "LG_UPD_9525010_2",
            elname: [
              "_rowstatus",
              "ASSET_PK",
              "ASSET_CODE",
              "ASSET_NAME",
              "ASSET_NAME_SHORT",
              "ASSET_NAME_SHORT_VI",
              "UOM",
              "WARRANTY_FR_DT",
              "WARRANTY_TO_DT",
              "SUPPLIER_PK",
              "SUPPLIER_ID",
              "SUPPLIER_NAME",
              "PARTNER_PK",
              "PARTNER_ID",
              "PARTNER_NAME",
              "F_NAME_01",
              "F_NAME_02",
              "INNIT_CHARGER_PK",
              "INNIT_CHARGER_ID",
              "INNIT_CHARGER_NAME",
              "BRAND",
              "ASSET_MODEL",
              "ASSET_CHECKING_DATE",
              "PMS_YN",
              "ASSET_SERIAL_NUMBER",
              "START_DATE",
              "END_DATE",
              "ASSET_AMOUNT",
              "CCY",
              "EX_RATE",
              "INNIT_TCO_ORG_PK",
              "DEPT_ID1",
              "DEPT_NAME1",
              "TLG_MA_ASSET_TYPE_PK",
              "TLG_MA_ASSET_GROUP_PK",
              "DESCRIPTION",
              "STATUS",
              "DOC_DATE",
              "DOC_NO",
              "TLG_IT_ITEM_PK",
              "ITEM_CODE",
              "ITEM_NAME",
              "MA_QTY",
              "PO_TYPE",
              "DEPR_SD_YN",
              "ACC_SLIP_NO",
              "ACC_SLIP_DATE",
              "EXPENSE_ACC_CODE",
              "EXP_AC_CDNM",
              "NODATA1",
              "NODATA2",
              "NODATA3",
              "NODATA4",
              "NODATA5",
              "NODATA6",
              "NODATA7",
              "NODATA8",
              "INVOICE_NO",
              "INVOICE_DATE",
              "DOC_AMOUNT",
              "ASSET_CATEGORY",
              "ASSET_ACC_CODE",
              "ASSET_AC_CDNM",
              "DEPR_ACC_CODE",
              "DEPR_AC_CDNM",
              "BUY_DATE",
              "ASSET_DES",
              "INNIT_TAC_ABPL_PK",
              "INNIT_LOCATION_CODE",
              "DEPR_DT",
              "DEPR_METHOD",
              "LIFE_MONTHS",
              "BEGIN_DEPR_AMT",
              "BEGIN_DEPR_MONTHS",
              "DEPR_SYS_DT",
              "ASSET_TYPE",
              "LABEL_YN",
              "TAC_ABPL_PK",
              "LOCATION_CODE",
              "TLG_PO_DEPT_PK",
              "DEPT_ID",
              "DEPT_NAME",
              "CHARGER_PK",
              "CHARGER_ID",
              "CHARGER_NAME",
              "DEGREE",
              "MANAGE_NO",
              "PROD_DATE",
              "EXTRA_MNG",
            ],
            data: {
              _rowstatus: "u",
              ASSET_PK: this.txtAssetPK,
              ASSET_CODE: this.txtAssetCode,
              ASSET_NAME: this.txtAssetName,
              ASSET_NAME_SHORT: this.txtShortName,
              ASSET_NAME_SHORT_VI: this.txtShortNameVI,
              UOM: this.itemUom,
              WARRANTY_FR_DT: this.txtWarrDateFr,
              WARRANTY_TO_DT: this.txtWarrDateTo,
              SUPPLIER_PK: this.txtSupplierPK,
              SUPPLIER_ID: this.txtSupplierCode,
              SUPPLIER_NAME: this.txtSupplierName,
              PARTNER_PK: this.txtWarrantyPartnerPK,
              PARTNER_ID: this.txtWarrantyPartnerCode,
              PARTNER_NAME: this.txtWarrantyPartnerName,
              F_NAME_01: this.txtFN01,
              F_NAME_02: this.txtFN02,
              INNIT_CHARGER_PK: this.txtChargerPK,
              INNIT_CHARGER_ID: this.txtChargerCode,
              INNIT_CHARGER_NAME: this.txtChargerName,
              BRAND: this.txtBrand,
              ASSET_MODEL: this.txtModel,
              ASSET_CHECKING_DATE: this.txtCheckingDate,
              PMS_YN: this.chkPMS,
              ASSET_SERIAL_NUMBER: this.txtSerialNumber,
              START_DATE: this.txtUseDateFr,
              END_DATE: this.txtUseDateTo,
              ASSET_AMOUNT: this.txtAssetAmt,
              CCY: this.itemCCY,
              EX_RATE: this.txtExRate,
              INNIT_TCO_ORG_PK: this.txtDeptPK,
              DEPT_ID1: this.txtDeptCode,
              DEPT_NAME1: this.txtDeptName,
              TLG_MA_ASSET_TYPE_PK: this.txtTLGMaAssetTypePK,
              TLG_MA_ASSET_GROUP_PK: this.txtTLGMaAssetGrpPK,
              DESCRIPTION: this.txtDescriptionTab2,
              STATUS: this.txtStatus,
              DOC_DATE: this.txtDocNoDate,
              DOC_NO: this.txtDocNo,
              TLG_IT_ITEM_PK: this.txtItemPK,
              ITEM_CODE: this.txtItemCode,
              ITEM_NAME: this.txtItemName,
              MA_QTY: this.txtCurrQty,
              PO_TYPE: this.itemPOType,
              DEPR_SD_YN: this.chkDeprSD,
              ACC_SLIP_NO: this.txtAccSlipNo,
              ACC_SLIP_DATE: this.txtAccSlipNoDate,
              EXPENSE_ACC_CODE: this.txtExpACC01CODE,
              EXP_AC_CDNM: this.txtExpACC01NAME,
              NODATA1: this.txtExpACC02CODE,
              NODATA2: this.txtExpACC02NAME,
              NODATA3: this.txtExpACC03CODE,
              NODATA4: this.txtExpACC03NAME,
              NODATA5: this.txtExpACC04CODE,
              NODATA6: this.txtExpACC04NAME,
              NODATA7: this.txtExpACC05CODE,
              NODATA8: this.txtExpACC05NAME,
              INVOICE_NO: this.txtInvoiceNo,
              INVOICE_DATE: this.txtInvoiceNoDate,
              DOC_AMOUNT: this.txtDocAmt,
              ASSET_CATEGORY: this.itemAssetCategory,
              ASSET_ACC_CODE: this.txtAssACC01CODE,
              ASSET_AC_CDNM: this.txtAssACC01NAME,
              DEPR_ACC_CODE: this.txtDeprACC01CODE,
              DEPR_AC_CDNM: this.txtDeprACC01NAME,
              BUY_DATE: this.txtBuyDate,
              ASSET_DES: this.txtDescription,
              INNIT_TAC_ABPL_PK: this.itemStartCostCenter,
              INNIT_LOCATION_CODE: this.itemLoc2,
              DEPR_DT: this.txtDeprDate,
              DEPR_METHOD: this.itemDeprMethod,
              LIFE_MONTHS: this.txtLifeMonths,
              BEGIN_DEPR_AMT: this.txtBeginAmt,
              BEGIN_DEPR_MONTHS: this.txtBeginMonths,
              DEPR_SYS_DT: this.txtStartDate,
              ASSET_TYPE: this.itemType,
              LABEL_YN: this.itemLabel,
              TAC_ABPL_PK: this.itemCurCostCenter,
              LOCATION_CODE: this.itemLoc3,
              TLG_PO_DEPT_PK: this.txtDeptPK2,
              DEPT_ID: this.txtDeptCode2,
              DEPT_NAME: this.txtDeptName2,
              CHARGER_PK: this.txtChargerPK2,
              CHARGER_ID: this.txtChargerCode2,
              CHARGER_NAME: this.txtChargerName2,
              DEGREE: this.txtDegree,
              MANAGE_NO: this.txtManageNo,
              PROD_DATE: this.txtProdDate,
              EXTRA_MNG: this.chkExtra,
            },
          };
          const resSaveD = await this._dsoCall(dsoSaveD, "update", false);
          if (resSaveD) {
            this.showNotification(
              "success",
              this.$t("update_success", "", 3000)
            );
          }
          break;
        case "item":
          this.$refs.dialogItem.dialogIsShow = true;
          break;
        case "start_cost_center":
          this.$refs.dialogCostCenter.dialogIsShow = true;
          this.checkChooseCostCenter = 1;
          break;
        case "start_organization":
          this.$refs.dialogStartOrganization.dialogIsShow = true;
          break;
        case "changer":
          this.$refs.dialogChanger.dialogIsShow = true;
          break;
        case "delete2":
          break;
        case "undelete":
          break;
        case "addGrdBI":
          this.$refs.dialogGetParts.dialogIsShow = true;
          break;
        case "deleteGrdBI":
          this.$refs.grdBI.deleteRows();
          break;
        case "undeleteGrdBI":
          this.$refs.grdBI.unDeleteRows();
          break;
        case "saveGrdBI":
          this.$refs.grdBI.saveData();
          break;
        case "addMS":
          this.$refs.dialogProcessEntry.dialogIsShow = true;
          break;
        case "saveMS":
          this.$refs.grdMS.saveData();
          break;
        case "deleteMS":
          this.$refs.grdMS.deleteRows();
          break;
        case "unDeleteMS":
          this.$refs.grdMS.unDeleteRows();
          break;
        case "addMP":
          if (this.txtAssetPK != 0) {
            const randPK = Math.random(2) * 10000;
            this.rowSelPK = randPK;
            this.$refs.grdMP.addRowStruct({
              PK: randPK,
              TLG_MA_ASSET_PK: this.txtAssetPK,
              ROWNUM: "",
              VOUCHER_NO: "",
              MONTH: "",
              AUTO_YN: "Y",
              REMARK: "",
            });
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_one_item", "", 3000)
            );
          }
          break;
        case "saveMP":
          this.$refs.grdMP.saveData();
          break;
        case "deleteMP":
          this.$refs.grdMP.deleteRows();
          break;
        case "unDeleteMP":
          this.$refs.grdMP.unDeleteRows();
          break;
      }
    },
    async getDataList() {
      const resDept = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["1"]
      );
      if (resDept.length > 0) {
        this.lstDept = resDept;
      }
      const resGrp = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["2"]
      );
      if (resGrp.length > 0) {
        this.lstGrp = resGrp;
      }
      const resCostCenter = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["3"]
      );
      if (resCostCenter.length > 0) {
        this.lstCostCenter = resCostCenter;
        this.lstStartCostCenter = resCostCenter;
        this.lstCurCostCenter = resCostCenter;
      }
      const resLoc = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["4"]
      );
      if (resLoc.length > 0) {
        this.lstLoc = resLoc;
        this.lstLoc2 = resLoc;
        this.lstLoc3 = resLoc;
      }
      const resStatus = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["5"]
      );
      if (resStatus.length > 0) {
        this.lstStatus = resStatus;
      }
      const resType = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["6"]
      );
      if (resType.length > 0) {
        this.lstType = resType;
      }
      const resCCY = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["7"]
      );
      if (resCCY.length > 0) {
        this.lstCCY = resCCY;
      }
      const resUOM = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["8"]
      );
      if (resUOM.length > 0) {
        this.lstUom = resUOM;
      }
      const resPOType = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["14"]
      );
      if (resPOType.length > 0) {
        this.lstPOType = resPOType;
      }
      const resTypeMS = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["15"]
      );
      if (resTypeMS.length > 0) {
        this.lstTypeMS = resTypeMS;
      }
    },
    initHeader() {
      this.headerGrdS = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ASSET_CODE",
          caption: this.$t("asset_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_NAME",
          caption: this.$t("asset_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CRT_BY",
          caption: this.$t("create_by"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CRT_DT",
          caption: this.$t("create_time"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
      ];
      this.headerGrdViewBI = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "TLG_MA_ASSET_PK",
          caption: this.$t("tlg_ma_asset_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PART_CODE",
          caption: this.$t("part_code"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PART_NAME",
          caption: this.$t("part_name"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstUom,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "PART_NAME_1",
          caption: this.$t("name_1"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PART_NAME_2",
          caption: this.$t("name_2"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "TR_AMOUNT",
          caption: this.$t("tr_amount"),
          width: 120,
          allowEditing: true,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "TR_CCY",
          caption: this.$t("ccy"),
          width: 120,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstCCY,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "EX_RATE",
          caption: this.$t("ex_rate"),
          width: 120,
          allowEditing: true,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "ITEM_AMOUNT",
          caption: this.$t("item_amount"),
          width: 120,
          allowEditing: true,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "ATT01",
          caption: this.$t("att01"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PARENT_PK",
          caption: this.$t("parent_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
      ];
      this.headerGrdMS = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "TLG_MA_ASSET_PK",
          caption: this.$t("tlg_ma_asset_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "TLG_MA_PROCESS_PK",
          caption: this.$t("tlg_ma_process_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MA_LAST_DATE",
          caption: this.$t("ma_last_date"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "MA_NEXT_DATE",
          caption: this.$t("ma_next_date"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use_yn"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "MA_TYPE",
          caption: this.$t("ma_type"),
          width: 120,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstTypeMS,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "MA_VALUE",
          caption: this.$t("ma_value"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
      ];
      this.headerGrdMP = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "TLG_MA_ASSET_PK",
          caption: this.$t("tlg_ma_asset_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ROWNUM",
          caption: this.$t("no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "VOUCHER_NO",
          caption: this.$t("transaction_num"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MONTH",
          caption: this.$t("month"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "AUTO_YN",
          caption: this.$t("auto_update"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "REMARK",
          caption: this.$t("remark"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
      ];
      this.headerGrdDH = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "MONTH",
          caption: this.$t("month"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "DAYS",
          caption: this.$t("days"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ORIGINAL_AMT_VND",
          caption: this.$t("original_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "ORIGINAL_AMT_USD",
          caption: this.$t("original_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "LIFE_MONTHS",
          caption: this.$t("life_months"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MONTHLY_AMT_VND",
          caption: this.$t("monthly_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "MONTHLY_AMT_USD",
          caption: this.$t("monthly_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DAILY_AMT_VND",
          caption: this.$t("daily_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DAILY_AMT_USD",
          caption: this.$t("daily_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DEPR_AMT_VND",
          caption: this.$t("depr_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DEPR_AMT_USD",
          caption: this.$t("depr_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "INCREASE_AMT_VND",
          caption: this.$t("increase_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "INCREASE_AMT_USD",
          caption: this.$t("increase_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DECREASE_AMT_VND",
          caption: this.$t("decrease_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DECREASE_AMT_USD",
          caption: this.$t("decrease_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DEPR_ACCUM_VND",
          caption: this.$t("depr_accum_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "DEPR_ACCUM_USD",
          caption: this.$t("depr_accum_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "REMAIN_AMT_VND",
          caption: this.$t("remain_amt_vnd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "REMAIN_AMT_USD",
          caption: this.$t("remain_amt_usd"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
        {
          dataField: "LOCATION",
          caption: this.$t("location"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PROJECT",
          caption: this.$t("project"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "DEPARTMENT",
          caption: this.$t("department"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CHARGER_SUPPLIER",
          caption: this.$t("charger_supplier"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
