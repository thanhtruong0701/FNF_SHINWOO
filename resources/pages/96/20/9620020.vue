<template>
<v-container fluid class="px-0 pt-2" v-resize="onResize">
  <v-row>
    <v-col cols="12" sm="12" md="4" lg="4" fluid class="pt-2 pr-2">
      <v-card :disabled="isRendering" :loading="isRendering">
        <v-row cols="12" sm="12" md="12" lg="12" justify="space-between" class="px-2">
          <v-col cols="12" sm="12" md="12" lg="12">
            <v-select dense v-model="lstCompany" :items="itemCompany" :label="$t('company')" item-text="NM" item-value="PK" persistent-hint :disabled="isProcessing">
            </v-select>
          </v-col>
          <v-col cols="12" sm="12" md="12" lg="12">
            <v-select dense v-model="lstStatus" :items="itemStatus" :label="$t('status')" item-text="VAL" item-value="KEY" persistent-hint :disabled="isProcessing"></v-select>
          </v-col>

          <v-col cols="12" sm="12" md="12" lg="12">
            <v-text-field v-model="txtObject" clearable dense hide-details :label="$t('object')" :disabled="isProcessing"></v-text-field>
          </v-col>

          <v-col cols="12" sm="12" md="12" lg="12" justify="end">
            <v-row cols="12" sm="12" md="12" lg="12" justify="end" class="mr-1">
              <v-btn :loading="isLoader" :disabled="isProcessing" color="success" @click="onSearchData">
                {{ $t("search") }}
                <template v-slot:isLoader>
                  <span>{{ $t("loading...") }}</span>
                </template>
              </v-btn>
            </v-row>
          </v-col>
        </v-row>

        <v-card-text class="pa-2">
          <!-- <v-slide-y-transition hide-on-leave> -->

          <DxTreeList ref="objs" :data-source="listObject" :expanded-row-keys="expandedRowKeys" :show-row-lines="true" :show-borders="true" :column-auto-width="true" key-expr="PK" parent-id-expr="P_PK" :row-alternation-enabled="true" :allow-column-resizing="true" column-resizing-mode="widget" :height="windowHeight * 0.6" @row-click="okClicked">
            <DxPaging :enabled="true" />

            <DxSelection mode="single" />
            <DxKeyboardNavigation :edit-on-key-press="true" />
            <DxColumn data-field="NM" :caption="$t('object')" />
            <!-- <DxColumn data-field="OBJ_ID" :caption="$t('code')" :width="150" /> -->

            <DxColumn data-field="OBJ_TYPE" :caption="$t('object_type')" :width="100">
              <DxLookup :data-source="itemTypeDATA" value-expr="PK" display-expr="NM" />
            </DxColumn>
          </DxTreeList>

          <!-- </v-slide-y-transition> -->
        </v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" sm="12" md="8" lg="8" fluid class="pt-2 pr-2">
      <v-row cols="12">
        <v-col cols="12">
          <v-card :disabled="isRendering" :loading="isRendering">
            <v-card-text>
              <v-row justify="end" class="mr-1">
                <!-- Create Root Folder Menu -->
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="addRootFunction">
                      <v-icon>mdi-map-marker-radius</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("add_root") }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="addObjFunction">
                      <v-icon>mdi-subdirectory-arrow-right</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("add_object") }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="saveObjFunction">
                      <v-icon>mdi-content-save-all</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("save") }}</span>
                </v-tooltip>

                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="delObjFuntion">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("delect") }}</span>
                </v-tooltip>
              </v-row>
              <v-row dense cols="12" sm="12" md="12" lg="12" justify="start" class="px-2">
                <v-col cols="12" sm="6" md="3" lg="3">
                  <v-text-field v-model="txtParent" clearable dense hide-details :label="$t('parent')" :disabled="true"></v-text-field>
                </v-col>
              </v-row>
              <v-row cols="12" sm="12" md="12" lg="12" justify="start" class="px-2">
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtName" clearable dense hide-details :label="$t('name')" :disabled="isProcessing"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtNameL" clearable dense hide-details :label="$t('lname')" :disabled="isProcessing"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtNameF" clearable dense hide-details :label="$t('fname')" :disabled="isProcessing"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtID" clearable dense hide-details :label="$t('id')" :disabled="isProcessing || isLockField"></v-text-field>
                </v-col>
                <v-col cols="12" sm="4" md="4" lg="4">
                  <v-select dense v-model="lstType" :items="itemType" :label="$t('object_type')" item-text="NM" item-value="PK" persistent-hint :disabled="isProcessing || isLockField">
                  </v-select>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-select dense v-model="lstStatusD" :items="itemStatusD" :label="$t('status')" item-text="VAL" item-value="KEY" persistent-hint :disabled="isProcessing"></v-select>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4">
                  <date-picker :defaultType="''" :disabled="isProcessing" :label="$t('from')" :inputValue="dtform" @returnValue="dtform = $event">
                  </date-picker>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4">
                  <date-picker :defaultType="''" :disabled="isProcessing" :label="$t('to')" :inputValue="dtTo" @returnValue="dtTo = $event">
                  </date-picker>
                </v-col>
              </v-row>
              <v-row cols="12" sm="12" md="12" lg="12" justify="start" class="px-2">
                <v-col cols="12" sm="6" md="4" lg="4" v-if="lstType == 1">
                  <v-select dense v-model="lstOrg" :items="itemOrg" :label="$t('org')" item-text="TEXT" item-value="PK" persistent-hint :disabled="isProcessing"></v-select>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4" v-if="lstType == 3||lstType == 6||lstType == 7">
                  <v-row cols="12">
                    <v-col cols="10">
                      <v-text-field v-model="txtItemNM" clearable dense hide-details :label="$t('item')" :disabled="true"></v-text-field>
                    </v-col>
                    <v-col cols="2">
                      <v-btn icon :disabled="isProcessing" @click="linkFunction">
                        <v-icon>mdi-key-link</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4" v-if="lstType == 4||lstType == 5">
                  <v-row cols="12">
                    <v-col cols="10">
                      <v-text-field v-model="txtAssetNM" clearable dense hide-details :label="$t('asset')" :disabled="true"></v-text-field>
                    </v-col>
                    <v-col cols="2">
                      <v-btn icon :disabled="isProcessing" @click="linkFunction">
                        <v-icon>mdi-key-link</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" v-if="(lstType == 1 || lstType == 2) && txtPK > 0">
          <v-card :disabled="isRendering" :loading="isRendering">
            <v-card-text>
              <v-row justify="end" class="mr-1">
                <!-- Create Root Folder Menu -->

                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="addChargerFunction">
                      <v-icon>mdi-plus-thick</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("add_object") }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="saveChargerFunction">
                      <v-icon>mdi-content-save-all</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("save") }}</span>
                </v-tooltip>

                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="delChargerFuntion">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("delect") }}</span>
                </v-tooltip>
              </v-row>
              <DxDataGrid ref="gridContainer" :data-source="lstCharger" :allow-column-reordering="true" :show-borders="true" key-expr="PK" @init-new-row="initNewRowDT" @row-inserted="rowInsertedDT" @row-updated="checkUpdatedDT" :onSelectionChanged="onSelectionChanged" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGridDT" @cellPrepared="OnRowPreparedDT" @rowClick="selectionChangedDetailDT">
                <DxSelection mode="single" />
                <DxKeyboardNavigation :edit-on-key-press="true" />
                <DxEditing :allow-updating="true" mode="cell" />
                <DxColumn data-field="MANAGER_NM" :allow-editing="false" :caption="$t('manager_emp', this._dictformid)" />
                <DxColumn data-field="CHARGER_NM" :allow-editing="false" :caption="$t('charger_emp', this._dictformid)" />
                <DxColumn :width="125" data-field="FROM_DT" :caption="$t('from_date')" data-type="date" />

                <DxColumn :width="125" data-field="TO_DT" :caption="$t('to_date')" data-type="date" />
                <DxColumn :width="125" data-field="ACTIVE_YN" :caption="$t('active')">
                  <DxLookup :data-source="itemStatusD" display-expr="VAL" value-expr="KEY" />
                </DxColumn>
              </DxDataGrid>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <DeleteDialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></DeleteDialog>
  <DeleteDialog ref="deleteChargerDialog" :deleteProps="deleteProps" @returnDeletedItem="removeChargerItem">
  </DeleteDialog>
  <ConfirmDialog ref="confirm_dialog" @onConfirm="saveGridDT"></ConfirmDialog>
  <EmployeeDialog ref="employeeDialog" @callBackData="mappingMng"></EmployeeDialog>
  <DynamicDialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :listLabel="listLabel" :listData="listData" @returnData="callBackDynamicDialog"></DynamicDialog>
</v-container>
</template>

<script>
import {
  DxTreeList,
  DxSelection,
  DxColumn
} from "devextreme-vue/tree-list";
import DatePicker from "@/components/control/DatePicker";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DxTreeList,
    DxSelection,
    DxColumn,
    "date-picker": DatePicker,
    DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  data: () => ({
    typeSite: "",
    listLabel: "",
    listData: [],
    type_code: "L",
    isRendering: false,
    isProcessing: false,
    isLoader: false,
    lstCompany: null,
    itemCompany: [],
    txtObject: "",
    lstStatus: null,
    listObject: [],
    expandedRowKeys: [1],

    isLockField: false,
    curr_parent_type: 0,
    txtParent: "",
    txtParentPK: "",
    txtPK: "",
    txtName: "",
    txtNameL: "",
    txtNameF: "",
    txtID: "",
    lstType: null,
    itemType: [],
    lstStatusD: null,
    dtTo: "",
    dtform: "",
    lstOrg: "",
    itemOrg: [],
    txtItemNM: "",
    txtItemPK: "",
    txtAssetNM: "",
    txtAssetPK: "",

    deleteProps: {},
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    multiSelectMode: false,
    moreParas: null,
    autoSearch: false,
    flagAction: "",
    lstCharger: [],
    tempRowSelect: null,

    selectedRowKeys: [],
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    itemStatus() {
      return [
        { KEY: "Y", VAL: this.$t("active"), },
        { KEY: "N", VAL: this.$t("unactive"), },
        { KEY: "A", VAL: this.$t("all"), },
      ];
    },
    itemStatusD() {
      return [
        { KEY: "Y", VAL: this.$t("active"), },
        { KEY: "N", VAL: this.$t("unactive"), },
      ];
    },
    itemTypeDATA() {
      return [
        { PK: 1, NM: this.$t("locale"), },
        { PK: 2, NM: this.$t("location"), },
        { PK: 3, NM: this.$t("item"), },
        { PK: 4, NM: this.$t("asset"), },
        { PK: 5, NM: this.$t("not asset"), },
        { PK: 6, NM: this.$t("mold type"), },
        { PK: 7, NM: this.$t("by cavity"), },
      ];
    },
  },

  async created() {
    this.lstCompany = this.user.TCO_COMPANY_PK;
    const dso = {
      type: "list",
      selpro: "LG_RPT_BASIC_INFO_3",
      para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
    };
    const result = await this._dsoCall(dso, "select", false);
    if (result.length > 0) {
			if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
				this.typeSite = "LGL"
			};
      if (result[0].PARTNER_NAME.indexOf('KPX') == 0) {
        this.typeSite = "KPX"
      };
      if (result[0].PARTNER_NAME.indexOf('OT MOTOR') == 0) {
        this.typeSite = "OT MOTOR"
      };
      if (result[0].PARTNER_NAME.indexOf('ILSHIN') > -1) {
        this.typeSite = "ILSHIN"
      };
      if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
        this.typeSite = "WEBCASH"
      };
      if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
        this.typeSite = "SAMBU"
      };
    }
  },
  mounted() {
    this.onFirstCall();
  },

  methods: {
    mounted() {
      this.onFirstCall();
    },

    async onFirstCall() {
      this.isProcessing = !this.isProcessing;
      try {
        this.itemCompany = await this._getCompanyByUser(this.user.PK);
        this.lstCompany = this.itemCompany[0].PK;
        this.lstStatus = this.itemStatus[0].KEY;

        this.itemOrg = await this._getOrg(this.lstCompany);
      } catch (e) {
        this.showNotification(
          "danger",
          this.$t("error_occurs", "common"),
          e.message
        );
      } finally {
        this.isProcessing = false;
      }

      this.onSetDataToRight();
    },

    async onSearchData() {
      this.isProcessing = true;
      this.isLoader = true;
      try {
        const result = await this.getObjData();
        if (result) {
          this.listObject = [...result];
        }
      } catch (e) {
        this.showNotification(
          "danger",
          this.$t("error_occurs", "common"),
          e.message
        );
      } finally {
        this.isProcessing = false;
      }
      this.isProcessing = false;
      this.isLoader = false;
    },

    async getObjData(lstName = null) {
      let param = [
        this.lstCompany,
        this.lstStatus,
        this.txtObject,
        this.type_code,
      ];

      const dso = {
        type: "grid",
        selpro: "lg_sel_9620020_obj",
        // updpro: "lg_upd_9620020_obj",
        para: param,
        elname: lstName,
      };

      if (lstName) {
        return await this._dsoCall(dso, "update", false);
      } else {
        return await this._dsoCall(dso, "select", false);
      }
    },

    formartDate: function (value) {
      let date = value;
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },

    okClicked: function (row) {
      if (row.isSelected) {
        this.onSetDataToRight(row.data);
      } else {}
    },

    onSetDataToRight: function (data = null) {
      if (!data) {
        this.isLockField = false;

        this.txtPK = "";
        this.txtParent = "";
        this.txtParentPK = "";
        this.txtID = "";
        this.txtName = "";
        this.txtNameL = "";
        this.txtNameF = "";
        this.lstStatusD = "";
        this.dtform = "";
        this.dtTo = "";
        this.lstOrg = "";
        this.txtItemNM = "";
        this.txtItemPK = "";
        this.txtAssetNM = "";
        this.txtAssetPK = "";

        this.dtform = this._CurrentDate();
      } else {
        this.isLockField = true;

        this.txtPK = data.PK;
        this.txtParentPK = data.P_PK;
        this.txtParent = data.P_NM;
        this.txtID = data.OBJ_ID;
        this.txtName = data.OBJ_NM;
        this.txtNameL = data.OBJ_LM;
        this.txtNameF = data.OBJ_FM;
        this.lstStatusD = data.ACTIVE_YN;
        if (!data.FROM_DT) {
          this.dtform = "";
        } else {
          this.dtform = data.FROM_DT;
        }
        if (!data.TO_DT) {
          this.dtTo = "";
        } else {
          this.dtTo = data.TO_DT;
        }

        this.lstType = data.OBJ_TYPE;
        this.lstOrg = data.TCO_ORG_PK;
        this.txtItemNM = data.TLG_IT_ITEM_NM;
        this.txtItemPK = data.TLG_IT_ITEM_PK;
        this.txtAssetNM = data.TLG_MA_ASSET_NM;
        this.txtAssetPK = data.TLG_MA_ASSET_PK;
      }

      if (this.isLockField) {
        this.itemType = this.itemTypeDATA.filter((item) => item.PK > 0);
      } else {
        if (this.curr_parent_type == 0) {
          this.isLockField = true;
          this.lstType = 1;
          this.itemType = this.itemTypeDATA.filter((item) => item.PK == 1);
        } else if (this.curr_parent_type != 1) {
          this.itemType = this.itemTypeDATA.filter((item) => item.PK > 1);
        }
      }

      if (this.txtMapIDPK > 0) {
        //loadNAME
      }

      if (this.lstType == 1 || this.lstType == 2) {
        //Load Charger
        this.getCharger();
      }
    },

    inValidate: function () {
      return true;
    },

    addRootFunction: function () {
      this.curr_parent_type = 0;
      this.onSetDataToRight();
    },
    addObjFunction: function () {
      // if(this.txtParentPK && this.txtParentPK != ""){
      //this.onSetDataToRight(null,this.txtParentPK)
      //  }else{
      //this.$refs.objs
      if (this.$refs.objs.instance.getSelectedRowsData().length > 0) {
        this.curr_parent_type = this.$refs.objs.instance.getSelectedRowsData()[0].INS_TYPE;
        this.onSetDataToRight();
        this.txtParentPK = this.$refs.objs.instance.getSelectedRowsData()[0].PK;
        this.txtParent = this.$refs.objs.instance.getSelectedRowsData()[0].NM;
        this.lstType = "";
      } else {
        this.addRootFunction();
      }

      //}
    },
    async saveObjFunction() {
      try {
        this.isProcessing = true;
        var row = this.$refs.objs.instance.getSelectedRowsData()[0];

        if (this.txtPK > 0) {
          //TODO
          this.flagAction = "UPDATE";
        } else {
          this.flagAction = "INSERT";
        }
        const data = [
          this.flagAction,
          this.txtPK,
          this.txtParentPK,
          this.txtID,
          this.txtName,
          this.txtNameL,
          this.txtNameF,
          this.lstType,
          this.lstStatusD,
          this.dtform,
          this.dtTo,
          this.lstCompany,
          this.lstOrg,
          this.txtItemPK,
          this.txtAssetPK,
        ];

        const res = await this.$axios.$post("dso/callproc", {
          proc: "LG_UPD_9620020_OBJ",
          para: this._formatNullValuesToEmpty(data),
        });
        if (res.data) {
          this.txtPK = res.data[0].PK;

          //TODO
          // await this.$store.dispatch("auth/getMenuList")
          this.onSearchData();
        } else {
          this.isProcessing = false;
          this.showNotification(
            "danger",
            this.$t("update_menu_failed"),
            res.message
          );
        }
      } catch (e) {
        this.isProcessing = false;
        this.showNotification(
          "danger",
          this.$t("error_occurs", "common"),
          e.message
        );
      }
    },
    delObjFuntion: function () {
      this.$refs.deleteDialog.dialogIsShow = true;
      this.deleteProps = {
        proc: "LG_UPD_9620020_OBJ",
        para: this._formatNullValuesToEmpty([
          "DELETE",
          this.txtPK,
          this.txtParentPK,
          this.txtID,
          this.txtName,
          this.txtNameL,
          this.txtNameF,
          this.lstType,
          this.lstStatusD,
          this.dtform,
          this.dtTo,
          this.lstCompany,
          this.lstOrg,
          this.txtItemPK,
          this.txtAssetPK,
        ]),
        arrayName: "",
      };
    },
    removeDeletedItem(deletedItemPK, arrayName) {
      this.onSearchData();
    },
    async callBackDynamicDialog(item) {
      if (this.lstType == 3) {
        this.txtItemNM = item.NAME;
        this.txtItemPK = item.PK;
      } else {
        this.txtAssetNM = item.NAME;
        this.txtAssetPK = item.PK;
      }
      if (!this.txtName) {
        this.txtName = item.NAME;
      }

      this.isLockField = true;
    },
    BuildDynamicHeader(p_table_nm) {
      let header = [];
      if (p_table_nm == "ITEM_GROUP_ASSET") {
        header = [{
            dataField: "CODE",
            caption: this.$t("item code", "common"),
          },
          {
            dataField: "NAME",
            caption: this.$t("item name", "common"),
          },
        ];
        return header;
      } else if (p_table_nm == "ITEM_ASSET") {
        header = [{
            dataField: "CODE",
            caption: this.$t("asset code", "common"),
          },
          {
            dataField: "NAME",
            caption: this.$t("asset name", "common"),
          },
        ];
        return header;
      }
    },
    linkFunction() {
      switch (this.lstType) {
        case 3:
          // this.dynamicHeader = this.BuildDynamicHeader("ITEM_GROUP_ASSET");
          // this.dialogTitle = this.$t("item group asset");
          // this.codeLabel = this.$t("item group");
          // this.nameLabel = "";
          // this.procedure = "lg_sel_item_dialog";
          // this.autoSearch = true;
          // this.moreParas = [null, 90];
          // this.listLabel = null
          // this.listData = []
          // this.$refs.refDynamicDialog.dialogIsShow = true;
          // break;
        case 6:
        case 7:
          if (this.typeSite == "OT MOTOR") {
            this.dynamicHeader = this.BuildDynamicHeader("ITEM_GROUP_ASSET");
            this.dialogTitle = this.$t("item group asset");
            this.codeLabel = this.$t("item code");
            this.nameLabel = "item name";
            this.procedure = "lg_sel_item_dialog_1";
            this.autoSearch = true;
            this.moreParas = null
            this.listLabel = "item_group"
            this.listData = [
              { PK: 1, TEXT: "Prod" },
              { PK: 2, TEXT: "Semi Prod" },
              { PK: 3, TEXT: "Asset" },
            ]
            this.$refs.refDynamicDialog.dialogIsShow = true;
          } else {
            this.dynamicHeader = this.BuildDynamicHeader("ITEM_ASSET");
            this.dialogTitle = this.$t("item group asset");
            this.codeLabel = this.$t("item group");
            this.nameLabel = "";
            this.procedure = "lg_sel_asset_dialog";
            this.moreParas = [null, 90];
            this.autoSearch = true;
            this.listLabel = ""
            this.listData = []
            this.$refs.refDynamicDialog.dialogIsShow = true;
          }
          break;
      
        default:
          this.dynamicHeader = this.BuildDynamicHeader("ITEM_ASSET");
          this.dialogTitle = this.$t("item group asset");
          this.codeLabel = this.$t("item group");
          this.nameLabel = "";
          this.procedure = "lg_sel_asset_dialog";
          this.moreParas = [null, 90];
          this.autoSearch = true;
          this.listLabel = ""
          this.listData = []
          this.$refs.refDynamicDialog.dialogIsShow = true;
          break;
      }
      // if (this.lstType == 3) {
      //   this.dynamicHeader = this.BuildDynamicHeader("ITEM_GROUP_ASSET");
      //   this.dialogTitle = this.$t("item group asset");
      //   this.codeLabel = this.$t("item group");
      //   this.nameLabel = "";
      //   this.procedure = this.typeSite == "OT MOTOR" ? "lg_sel_item_dialog_1" : "lg_sel_item_dialog";
      //   this.moreParas = [null, 90];
      //   this.autoSearch = true;
      //   this.listLabel = "item_group"
      //   this.listData = [
      //     { PK: 1, TEXT: "Prod" },
      //     { PK: 2, TEXT: "Semi Prod" },
      //     { PK: 3, TEXT: "Asset" },
      //   ]
      //   this.$refs.refDynamicDialog.dialogIsShow = true;
      // } else {
      //   this.dynamicHeader = this.BuildDynamicHeader("ITEM_ASSET");
      //   this.dialogTitle = this.$t("item group asset");
      //   this.codeLabel = this.$t("item group");
      //   this.nameLabel = "";
      //   this.procedure = "lg_sel_asset_dialog";
      //   this.moreParas = [null, 90];
      //   this.autoSearch = true;
      //   this.listLabel = ""
      //   this.listData = []
      //   this.$refs.refDynamicDialog.dialogIsShow = true;
      // }
    },

    async getCharger() {
      this.isProcessing = true;
      const dso = {
        type: "grid",
        selpro: "lg_sel_9620020_obj_charger",
        para: [this.txtPK],
      };
      this.lstCharger = await this._dsoCall(dso, "select", false);
      this.isProcessing = false;
    },
    initNewRowDT(e) {
      e.data._rowstatus = "i";
    },
    rowInsertedDT(e) {
      this.dataListDT.unshift(e.data);
      this.dataListDT.pop();
    },

    checkUpdatedDT(e) {
      if (e.data._rowstatus !== "i") {
        e.data._rowstatus = "u";
      }
    },

    onSelectionChanged({
      selectedRowKeys
    }) {
      this.selectedRowKeys = selectedRowKeys;
    },

    OnRowPreparedDT(e) {
      if (e.rowType === "header") {
        e.cellElement.style.textAlign = "center";
      }
    },

    selectionChangedDetailDT(e) {
      this.selectedItemKeysDT = e;
    },

    onCellDbClickMasterGridDT(item) {
      if (item.column.dataField == "MANAGER_NM") {
        this.$refs.employeeDialog.dialogIsShow = true;
        this.tempRowSelect = item;
      } else if (item.column.dataField == "CHARGER_NM") {
        this.$refs.employeeDialog.dialogIsShow = true;
        this.tempRowSelect = item;
      } else {
        this.tempRowSelect = null;
      }
    },
    logEvent(eventName) {
      console.log(eventName);
    },
    mappingMng(item) {
      if (this.tempRowSelect != null) {
        if (this.tempRowSelect.column.dataField == "MANAGER_NM") {
          this.lstCharger[this.tempRowSelect.rowIndex].MANAGER_PK = item.PK;
          this.lstCharger[this.tempRowSelect.rowIndex].MANAGER_NM =
            item.FULL_NAME;
        } else if (this.tempRowSelect.column.dataField == "CHARGER_NM") {
          this.lstCharger[this.tempRowSelect.rowIndex].CHARGER_PK = item.PK;
          this.lstCharger[this.tempRowSelect.rowIndex].CHARGER_NM =
            item.FULL_NAME;
        }

        this.$refs.gridContainer.instance.refresh();
      }
    },
    addChargerFunction() {
      this.lstCharger.push({
        _rowstatus: "i",
        PK: this._getTimeSpan(),
        P_PK: this.txtPK,
        MANAGER_PK: "",
        MANAGER_NM: "",
        CHARGER_PK: "",
        CHARGER_NM: "",
        FROM_DT: this._CurrentDate(),
        TO_DT: "",
        ACTIVE_YN: "Y",
      });
    },
    delChargerFuntion() {
      this.checkMarkUnmark();
    },

    checkMarkUnmark() {
      // this.isMarked = !this.isMarked
      // if(this.isMarked === true) {
      this.markDeleteItems();
      // } else {
      //   this.undoMarkDeleteItems()
      // }
    },
    markDeleteItems() {
      for (let i = 0; i < this.lstCharger.length; i++) {
        const word = this.lstCharger[i];
        for (let j = 0; j < this.selectedRowKeys.length; j++) {
          const item = this.selectedRowKeys[j];
          if (item === word.PK) {
            if (word._rowstatus !== "d") {
              word._rowstatus = "d";
              var index = this.$refs.gridContainer.instance.getRowIndexByKey(
                item
              );
              this.$refs.gridContainer.instance.getRowElement(
                index
              )[0].style.backgroundColor = "#ff5252";
            }
          }
        }
      }
    },

    undoMarkDeleteItems() {
      if (!this.selectedRowKeys.length) {
        this.lstCharger.forEach((item, index) => {
          if (item._rowstatus === "d") {
            item._rowstatus = "";
          }
        });
      } else {
        for (let i = 0; i < this.lstCharger.length; i++) {
          const word = this.lstCharger[i];
          for (let j = 0; j < this.selectedRowKeys.length; j++) {
            const item = this.selectedRowKeys[j];
            if (item === word.PK) {
              word._rowstatus = "";
            }
          }
        }
      }
    },
    saveChargerFunction() {
      this.$refs.confirm_dialog.showConfirm(this.$t("do_you_want_save"));
    },
    async saveGridDT() {
      this.isProcessing = true;

      const dso = {
        type: "grid",
        selpro: "lg_sel_9620020_obj_charger",
        updpro: "lg_upd_9620020_obj_charger",
        para: [this.txtPK],
        elname: [
          "_rowstatus",
          "PK",
          "P_PK",
          "MANAGER_PK",
          "CHARGER_PK",
          "FROM_DT",
          "TO_DT",
          "ACTIVE_YN",
        ],
        data: this.lstCharger,
      };
      const result = await this._dsoCall(dso, "update", false);
      if (result) {
        this.lstCharger = result;
      }
      this.selectedItemKeysDT = [];
      this.tempRowSelect = null;
      this.selectedRowKeys = [];

      this.isProcessing = false;
    },
    async removeChargerItem() {},
    _getTimeSpan() {
      const today = new Date();
      return today.getTime();
    },
  },
};
</script> 

<style scoped>
.dx-row-del {
  background-color: red !important;
}
</style>
