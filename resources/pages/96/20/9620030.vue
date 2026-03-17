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

          <DxTreeList ref="objs" :data-source="listObject" :expanded-row-keys="expandedRowKeys" :show-row-lines="true" :show-borders="false" :column-auto-width="true" key-expr="PK_KEY" parent-id-expr="P_PK_KEY" :row-alternation-enabled="true" :allow-column-resizing="true" column-resizing-mode="widget" :height="windowHeight * 0.6" @row-click="okClicked">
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

                <v-tooltip bottom v-if="lstType > 1">
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="addObjFunction">
                      <v-icon>mdi-subdirectory-arrow-right</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("add_object") }}</span>
                </v-tooltip>
                <v-tooltip bottom v-if="lstType == 3">
                  <template v-slot:activator="{ on }">
                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="saveObjFunction">
                      <v-icon>mdi-content-save-all</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("save") }}</span>
                </v-tooltip>

                <v-tooltip bottom v-if="lstType == 3">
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
                  <v-text-field v-model="txtName" clearable dense hide-details :label="$t('name')" :disabled="isProcessing || isLockField"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtNameL" clearable dense hide-details :label="$t('lname')" :disabled="isProcessing || isLockField"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtNameF" clearable dense hide-details :label="$t('fname')" :disabled="isProcessing || isLockField"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-text-field v-model="txtID" clearable dense hide-details :label="$t('id')" :disabled="isProcessing || isLockField"></v-text-field>
                </v-col>
                <v-col cols="12" sm="4" md="4" lg="4">
                  <v-select dense v-model="lstType" :items="itemType" :label="$t('object_type')" item-text="NM" item-value="PK" persistent-hint :disabled="isProcessing || isLockField">
                  </v-select>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4">
                  <v-select dense v-model="lstStatusD" :items="itemStatusD" :label="$t('status')" item-text="VAL" item-value="KEY" persistent-hint :disabled="isProcessing || isLockField"></v-select>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4">
                  <DatePicker :defaultType="''" :disabled="isProcessing || isLockField" :label="$t('from')" :inputValue="dtform" @returnValue="dtform = $event">
                  </DatePicker>
                </v-col>

                <v-col cols="12" sm="6" md="4" lg="4">
                  <DatePicker :defaultType="''" :disabled="isProcessing || isLockField" :label="$t('to')" :inputValue="dtTo" @returnValue="dtTo = $event">
                  </DatePicker>
                </v-col>
              </v-row>

              <v-row cols="12" sm="12" md="12" lg="12" justify="start" class="px-2" v-if="lstType == 3">
                <v-col cols="12" sm="6" md="6" lg="6">
                  <v-select outlined dense v-model="lstInsContents" :items="itemInsContents" :label="$t('inspection_contents')" item-text="NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
                </v-col>
                <v-col cols="12" sm="6" md="6" lg="6">
                  <v-select outlined dense v-model="lstInsStandard" :items="itemInsStandard" :label="$t('inspection_standard')" item-text="NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
                </v-col>
                <v-col cols="12" sm="6" md="6" lg="6">
                  <v-select outlined dense v-model="lstInsMethod" :items="itemInsMethod" :label="$t('inspection_method')" item-text="NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
                </v-col>
                <v-col cols="12" sm="6" md="6" lg="6">
                  <v-select outlined dense v-model="lstInsUnit" :items="itemInsUnit" :label="$t('inspection_sunit')" item-text="NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <DeleteDialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></DeleteDialog>
</v-container>
</template>

<script>
import {
  DxTreeList,
  DxSelection,
  DxColumn
} from "devextreme-vue/tree-list";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DxTreeList,
    DxSelection,
    DxColumn,
    DatePicker: () => import("@/components/control/DatePicker"),
    DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
  },

  data: () => ({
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
    curr_parent_type: 1,
    txtParent: "",
    txtParentPK: 0,
    txtPK: "",
    txtName: "",
    txtNameL: "",
    txtNameF: "",
    txtID: "",
    lstType: 0,
    itemType: [],
    lstStatusD: null,
    dtTo: "",
    dtform: "",
    lstInsContents: "",
    itemInsContents: [],
    lstInsStandard: "",
    itemInsStandard: [],
    lstInsMethod: "",
    itemInsMethod: [],
    lstInsUnit: "",
    itemInsUnit: [],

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
    tempRowSelect: null,

    selectedRowKeys: [],
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    itemStatus() {
      return [{
          KEY: "Y",
          VAL: this.$t("active"),
        },
        {
          KEY: "N",
          VAL: this.$t("unactive"),
        },
        {
          KEY: "A",
          VAL: this.$t("all"),
        },
      ];
    },
    itemStatusD() {
      return [{
          KEY: "Y",
          VAL: this.$t("active"),
        },
        {
          KEY: "N",
          VAL: this.$t("unactive"),
        },
      ];
    },
    itemTypeDATA() {
      return [{
          PK: 1,
          NM: this.$t("locale"),
        },
        {
          PK: 2,
          NM: this.$t("location"),
        },
        {
          PK: 3,
          NM: this.$t("point"),
        },
      ];
    },
  },

  created() {
    this.lstCompany = this.user.TCO_COMPANY_PK;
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

        const res2 = await this.$axios.$post("dso/callproc", {
          proc: "LG_SEL_9620020_OBJ_D",
          para: ["POQC0007"],
        });
        if (res2.data.length > 0) {
          this.itemInsContents = res2.data;
        }
        const res3 = await this.$axios.$post("dso/callproc", {
          proc: "LG_SEL_9620020_OBJ_D",
          para: ["POQC0008"],
        });
        if (res3.data.length > 0) {
          this.itemInsStandard = res3.data;
        }

        const res4 = await this.$axios.$post("dso/callproc", {
          proc: "LG_SEL_9620020_OBJ_D",
          para: ["POQC0009"],
        });
        if (res4.data.length > 0) {
          this.itemInsMethod = res4.data;
        }

        const res5 = await this.$axios.$post("dso/callproc", {
          proc: "LG_SEL_9620020_OBJ_D",
          para: ["POQC0010"],
        });
        if (res5.data.length > 0) {
          this.itemInsUnit = res5.data;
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
        selpro: "lg_sel_9620030_obj",
        // updpro: "lg_upd_9620030_obj",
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
        this.lstInsContents = "";
        this.lstInsStandard = "";
        this.lstInsMethod = "";
        this.lstInsUnit = "";
        this.dtform = this._CurrentDate();
        this.lstType = "";
      } else {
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

        this.lstInsContents = data.SPEC_CONTENTS;
        this.lstInsStandard = data.SPEC_STANDARD;
        this.lstInsMethod = data.SPEC_METHOD;
        this.lstInsUnit = data.SPEC_UNIT;

        this.lstType = data.OBJ_TYPE;

        if (this.lstType < 3) {
          this.isLockField = true;
        } else {
          this.isLockField = false;
        }
      }

      if (this.isLockField) {
        this.itemType = this.itemTypeDATA.filter((item) => item.PK > 0);
      } else {
        if (this.curr_parent_type == 0) {
          // this.isLockField = true
          this.lstType = 1;
          this.itemType = this.itemTypeDATA.filter((item) => item.PK == 1);
        } else if (this.curr_parent_type != 1) {
          this.itemType = this.itemTypeDATA.filter((item) => item.PK > 2);
        }
      }

      if (this.txtMapIDPK > 0) {
        //loadNAME
      }
    },

    inValidate: function () {
      return true;
    },

    addObjFunction: function () {
      // if(this.txtParentPK && this.txtParentPK != ""){
      //this.onSetDataToRight(null,this.txtParentPK)
      //  }else{
      //this.$refs.objs
      if (this.$refs.objs.instance.getSelectedRowsData().length > 0) {
        let type = this.$refs.objs.instance.getSelectedRowsData()[0].OBJ_TYPE;
        if (type > 1) {
          this.curr_parent_type = type;
          this.onSetDataToRight();
          this.txtParentPK = this.$refs.objs.instance.getSelectedRowsData()[0].PK;
          this.txtParent = this.$refs.objs.instance.getSelectedRowsData()[0].NM;
          this.lstType = 3;
        }
      } else {}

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
          this.curr_parent_type == 2 ? "" : this.txtParentPK,
          this.curr_parent_type == 2 ? this.txtParentPK : "",
          this.txtID,
          this.txtName,
          this.txtNameL,
          this.txtNameF,
          this.lstStatusD,
          this.dtform,
          this.dtTo,

          this.lstInsContents,
          this.lstInsStandard,
          this.lstInsMethod,
          this.lstInsUnit,
        ];

        const res = await this.$axios.$post("dso/callproc", {
          proc: "LG_UPD_9620030_OBJ",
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
        proc: "LG_UPD_9620030_OBJ",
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
          this.textAssetPK,
        ]),
        arrayName: "",
      };
    },
    removeDeletedItem(deletedItemPK, arrayName) {
      this.onSearchData();
    },
  },
};
</script> 

<style scoped>
.dx-row-del {
  background-color: red !important;
}
</style>
